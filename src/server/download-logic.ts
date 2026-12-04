import { lookup } from 'node:dns/promises';
import net from 'node:net';
import type { ReadableStreamDefaultReader } from 'node:stream/web';
import {
  extractKnownExtension,
  normalizeFileExtension,
  parseGoogleDriveUrl,
  stripKnownExtension,
} from '../utils/driveDownload';

const ALLOWED_INITIAL_HOSTS = new Set([
  'drive.google.com',
  'drive.usercontent.google.com',
  'docs.google.com',
  'dropbox.com',
  'www.dropbox.com',
  'dl.dropboxusercontent.com',
]);

function isAllowedInitialHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (ALLOWED_INITIAL_HOSTS.has(host)) return true;
  if (host.endsWith('.supabase.co')) return true;
  return false;
}

function isAllowedRedirectHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === 'accounts.google.com') return false;
  if (isAllowedInitialHost(host)) return true;
  if (host.endsWith('.googleusercontent.com')) return true;
  if (host.endsWith('.drive.google.com')) return true;
  if (host.endsWith('.dropboxusercontent.com')) return true;
  if (host.endsWith('.dropbox.com')) return true;
  return false;
}

function isPrivateOrReservedIp(ip: string): boolean {
  const cleanIp = ip.toLowerCase().replace(/^::ffff:/, '');
  if (net.isIPv4(cleanIp)) {
    const parts = cleanIp.split('.').map(Number);
    if (parts.length !== 4 || parts.some(Number.isNaN)) return true;
    const [a, b] = parts;
    if (a === 0) return true; // 0.0.0.0/8
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
    if (a === 127) return true; // Loopback 127.0.0.0/8
    if (a === 169 && b === 254) return true; // Link-local / Cloud metadata 169.254.0.0/16
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
    if (a === 192 && b === 168) return true; // 192.168.0.0/16
    if (a >= 224) return true; // Multicast / Reserved
    return false;
  }

  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return true;
    if (lower.startsWith('fc') || lower.startsWith('fd')) return true; // ULA fc00::/7
    if (lower.startsWith('fe8') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) {
      return true; // Link-local fe80::/10
    }
    return false;
  }

  return true;
}

async function assertSafePublicUrl(urlObj: URL, allowRedirectHosts: boolean): Promise<void> {
  if (urlObj.protocol !== 'https:') {
    throw new Error('Hanya protokol HTTPS yang diizinkan.');
  }
  if (urlObj.username || urlObj.password) {
    throw new Error('URL tidak valid.');
  }
  if (urlObj.port && urlObj.port !== '443') {
    throw new Error('Port URL tidak diizinkan.');
  }

  const host = urlObj.hostname.toLowerCase();
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) {
    throw new Error('Host lokal tidak diizinkan.');
  }

  const hostAllowed = allowRedirectHosts ? isAllowedRedirectHost(host) : isAllowedInitialHost(host);
  if (!hostAllowed) {
    throw new Error('Domain tautan tidak didukung oleh proxy unduhan.');
  }

  if (net.isIP(host)) {
    if (isPrivateOrReservedIp(host)) {
      throw new Error('Alamat IP privat tidak diizinkan.');
    }
    return;
  }

  try {
    const resolved = await lookup(host, { all: true });
    if (!resolved || resolved.length === 0) {
      throw new Error('Host tidak dapat dijangkau.');
    }
    for (const entry of resolved) {
      if (isPrivateOrReservedIp(entry.address)) {
        throw new Error('Host mengarah ke jaringan privat.');
      }
    }
  } catch (err: any) {
    if (err?.message?.includes('privat') || err?.message?.includes('Host')) {
      throw err;
    }
    throw new Error('Gagal memverifikasi domain tujuan.');
  }
}

const MIME_TO_EXT: Record<string, string> = {
  'application/pdf': '.pdf',
  'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
  'application/vnd.ms-excel': '.xls',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx',
  'application/vnd.ms-powerpoint': '.ppt',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': '.pptx',
  'application/vnd.oasis.opendocument.text': '.odt',
  'application/vnd.oasis.opendocument.spreadsheet': '.ods',
  'application/vnd.oasis.opendocument.presentation': '.odp',
  'application/zip': '.zip',
  'application/x-zip-compressed': '.zip',
  'application/x-rar-compressed': '.rar',
  'application/vnd.rar': '.rar',
  'application/x-7z-compressed': '.7z',
  'text/plain': '.txt',
  'text/csv': '.csv',
  'application/rtf': '.rtf',
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
  'audio/mpeg': '.mp3',
  'video/mp4': '.mp4',
  'audio/wav': '.wav',
  'application/epub+zip': '.epub',
};

const EXT_TO_MIME: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.odt': 'application/vnd.oasis.opendocument.text',
  '.ods': 'application/vnd.oasis.opendocument.spreadsheet',
  '.odp': 'application/vnd.oasis.opendocument.presentation',
  '.zip': 'application/zip',
  '.rar': 'application/vnd.rar',
  '.7z': 'application/x-7z-compressed',
  '.txt': 'text/plain; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.rtf': 'application/rtf',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.wav': 'audio/wav',
  '.epub': 'application/epub+zip',
};

function parseUpstreamFilename(contentDisposition: string | null): string | null {
  if (!contentDisposition) return null;

  const utf8Match = contentDisposition.match(/filename\*\s*=\s*UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim().replace(/^["']|["']$/g, ''));
    } catch {
      // Fallback below
    }
  }

  const quotedMatch = contentDisposition.match(/filename\s*=\s*"([^"]+)"/i);
  if (quotedMatch?.[1]) {
    return quotedMatch[1].trim();
  }

  const plainMatch = contentDisposition.match(/filename\s*=\s*([^;\s]+)/i);
  if (plainMatch?.[1]) {
    return plainMatch[1].trim().replace(/^["']|["']$/g, '');
  }

  return null;
}

function sanitizeFilename(name: string): string {
  return name
    .replace(/[\\/:*?"<>|\r\n\0]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getAttr(tag: string, attrName: string): string | null {
  const re = new RegExp(`(?:^|\\s)${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = tag.match(re);
  if (!m) return null;
  return (m[1] ?? m[2] ?? m[3] ?? '').replace(/&amp;/g, '&');
}

function extractDriveConfirmUrl(html: string, fallbackUrl: string): string | null {
  if (!html) return null;

  // Match Google Drive virus-scan / large-file download form regardless of quote style or attribute order
  const formTags = html.match(/<form\b[^>]*>/gi) || [];
  let actionBase: string | null = null;
  for (const formTag of formTags) {
    const idVal = getAttr(formTag, 'id');
    const actionVal = getAttr(formTag, 'action');
    if (idVal === 'download-form' || (actionVal && actionVal.includes('drive.usercontent.google.com/download'))) {
      actionBase = actionVal || 'https://drive.usercontent.google.com/download';
      break;
    }
  }

  const params = new URLSearchParams();
  const inputTags = html.match(/<input\b[^>]*>/gi) || [];
  for (const tag of inputTags) {
    const inputType = (getAttr(tag, 'type') || '').toLowerCase();
    if (inputType && inputType !== 'hidden') continue;
    const name = getAttr(tag, 'name');
    const val = getAttr(tag, 'value');
    if (name && val !== null) {
      params.set(name, val);
    }
  }

  if (params.has('id') && (params.has('uuid') || params.has('confirm') || params.has('at'))) {
    if (!params.has('export')) params.set('export', 'download');
    if (!params.has('confirm')) params.set('confirm', 't');
    const base = actionBase || 'https://drive.usercontent.google.com/download';
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}${params.toString()}`;
  }

  // Legacy confirm link pattern
  const confirmHrefMatch = html.match(/href\s*=\s*["'](\/uc\?[^"']*confirm=[^"']+)["']/i);
  if (confirmHrefMatch?.[1]) {
    return `https://drive.google.com${confirmHrefMatch[1].replace(/&amp;/g, '&')}`;
  }

  // Fallback uuid extraction
  for (const tag of inputTags) {
    if (getAttr(tag, 'name') === 'uuid') {
      const uuid = getAttr(tag, 'value');
      if (uuid) {
        try {
          const u = new URL(fallbackUrl);
          const id = u.searchParams.get('id');
          if (id) {
            return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t&uuid=${encodeURIComponent(uuid)}`;
          }
        } catch {
          return null;
        }
      }
    }
  }

  return null;
}

function analyzeDriveHtmlError(html: string, status: number): { status: number; message: string } {
  const lower = html.toLowerCase();
  if (lower.includes('servicelogin') || lower.includes('accounts.google.com') || lower.includes('you need access') || lower.includes('request access') || lower.includes('minta akses')) {
    return {
      status: 403,
      message: 'File Google Drive masih bersifat pribadi. Ubah akses berbagi menjadi "Siapa saja yang memiliki link" agar dapat diunduh langsung.',
    };
  }
  if (lower.includes('quota') || lower.includes('too many users have viewed or downloaded')) {
    return {
      status: 429,
      message: 'Batas unduhan Google Drive untuk file ini sedang penuh. Silakan coba lagi beberapa saat.',
    };
  }
  if (status === 404 || lower.includes('error 404') || lower.includes('not found') || lower.includes('file does not exist')) {
    return {
      status: 404,
      message: 'File tidak ditemukan di Google Drive (tautan mungkin salah atau sudah dihapus).',
    };
  }
  return {
    status: 422,
    message: 'Tautan tidak menghasilkan file dokumen langsung. Pastikan tautan mengarah ke file publik yang valid.',
  };
}

function isLikelyHtmlBuffer(buf: Uint8Array): boolean {
  if (buf.length === 0) return false;
  const head = Buffer.from(buf.subarray(0, Math.min(buf.length, 512)))
    .toString('utf8')
    .replace(/^\uFEFF/, '')
    .trimStart()
    .toLowerCase();

  return (
    head.startsWith('<!doctype html') ||
    head.startsWith('<html') ||
    head.startsWith('<head') ||
    head.startsWith('<script') ||
    head.startsWith('<title')
  );
}

function sniffBufferType(buf: Uint8Array, preferredExt: string): { ext: string; mime: string } | null {
  if (buf.length < 4) return null;

  // %PDF-
  if (buf.length >= 5 && buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46 && buf[4] === 0x2d) {
    return { ext: '.pdf', mime: 'application/pdf' };
  }
  // PNG
  if (buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { ext: '.png', mime: 'image/png' };
  }
  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: '.jpg', mime: 'image/jpeg' };
  }
  // GIF
  if (buf.length >= 6 && buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) {
    return { ext: '.gif', mime: 'image/gif' };
  }
  // WEBP
  if (
    buf.length >= 12 &&
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
  ) {
    return { ext: '.webp', mime: 'image/webp' };
  }
  // RAR
  if (buf.length >= 7 && buf[0] === 0x52 && buf[1] === 0x61 && buf[2] === 0x72 && buf[3] === 0x21) {
    return { ext: '.rar', mime: 'application/vnd.rar' };
  }
  // 7z
  if (buf.length >= 6 && buf[0] === 0x37 && buf[1] === 0x7a && buf[2] === 0xbc && buf[3] === 0xaf && buf[4] === 0x27 && buf[5] === 0x1c) {
    return { ext: '.7z', mime: 'application/x-7z-compressed' };
  }
  // OLE2 legacy Office (.doc, .xls, .ppt)
  if (
    buf.length >= 8 &&
    buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0 &&
    buf[4] === 0xa1 && buf[5] === 0xb1 && buf[6] === 0x1a && buf[7] === 0xe1
  ) {
    if (preferredExt === 'xls') return { ext: '.xls', mime: 'application/vnd.ms-excel' };
    if (preferredExt === 'ppt') return { ext: '.ppt', mime: 'application/vnd.ms-powerpoint' };
    return { ext: '.doc', mime: 'application/msword' };
  }
  // ZIP / OOXML / ODF / EPUB
  if (buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04) {
    const ascii = Buffer.from(buf).toString('latin1');
    if (ascii.includes('word/')) {
      return { ext: '.docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
    }
    if (ascii.includes('xl/')) {
      return { ext: '.xlsx', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };
    }
    if (ascii.includes('ppt/')) {
      return { ext: '.pptx', mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' };
    }
    if (ascii.includes('application/vnd.oasis.opendocument.text')) {
      return { ext: '.odt', mime: 'application/vnd.oasis.opendocument.text' };
    }
    if (ascii.includes('application/vnd.oasis.opendocument.spreadsheet')) {
      return { ext: '.ods', mime: 'application/vnd.oasis.opendocument.spreadsheet' };
    }
    if (ascii.includes('application/epub+zip')) {
      return { ext: '.epub', mime: 'application/epub+zip' };
    }
    if (preferredExt && ['docx', 'xlsx', 'pptx', 'odt', 'ods', 'odp', 'epub', 'zip'].includes(preferredExt)) {
      const extWithDot = `.${preferredExt}`;
      return { ext: extWithDot, mime: EXT_TO_MIME[extWithDot] || 'application/zip' };
    }
    return { ext: '.zip', mime: 'application/zip' };
  }

  return null;
}

async function fetchWithSafeRedirects(
  startUrl: string,
  signal: AbortSignal
): Promise<{ response: Response; finalUrl: string; requiresAuthRedirect?: boolean }> {
  let currentUrl = startUrl;
  const cookieJar: string[] = [];

  for (let hop = 0; hop < 8; hop++) {
    const parsed = new URL(currentUrl);
    await assertSafePublicUrl(parsed, hop > 0);

    const headers: Record<string, string> = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      'Accept': '*/*',
    };
    if (cookieJar.length > 0) {
      headers['Cookie'] = cookieJar.join('; ');
    }

    const res = await fetch(currentUrl, {
      method: 'GET',
      headers,
      redirect: 'manual',
      signal,
    });

    const setCookies = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
    for (const c of setCookies) {
      const pair = c.split(';')[0]?.trim();
      if (pair) cookieJar.push(pair);
    }

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('location');
      if (!location) {
        return { response: res, finalUrl: currentUrl };
      }

      const nextUrl = new URL(location, currentUrl);
      const nextHost = nextUrl.hostname.toLowerCase();
      if (nextHost === 'accounts.google.com' || nextUrl.pathname.toLowerCase().includes('servicelogin')) {
        return { response: res, finalUrl: currentUrl, requiresAuthRedirect: true };
      }

      await assertSafePublicUrl(nextUrl, true);
      currentUrl = nextUrl.toString();
      continue;
    }

    return { response: res, finalUrl: currentUrl };
  }

  throw new Error('Terlalu banyak pengalihan URL.');
}

async function readInitialHeadChunk(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  minBytes = 4096
): Promise<{ head: Uint8Array; done: boolean }> {
  const chunks: Uint8Array[] = [];
  let total = 0;
  let streamDone = false;

  while (total < minBytes) {
    const { value, done } = await reader.read();
    if (done) {
      streamDone = true;
      break;
    }
    if (value && value.byteLength > 0) {
      chunks.push(value);
      total += value.byteLength;
    }
  }

  if (chunks.length === 0) {
    return { head: new Uint8Array(0), done: streamDone };
  }
  if (chunks.length === 1) {
    return { head: chunks[0], done: streamDone };
  }

  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { head: combined, done: streamDone };
}

export async function handleDownloadProxy(req: any, res: any): Promise<void> {
  const rawUrl = typeof req.query?.url === 'string' ? req.query.url.trim() : '';
  const requestedFilename = typeof req.query?.filename === 'string' ? req.query.filename.trim() : '';
  const rawRequestedExt = typeof req.query?.ext === 'string' ? req.query.ext.trim() : '';
  const normalizedRequestedExt = normalizeFileExtension(rawRequestedExt);
  const isVerifiedFetch = req.headers?.['x-requested-download'] === '1';

  if (!rawUrl) {
    res.status(400).json({ error: 'Parameter url wajib diisi.' });
    return;
  }

  let parsedInput: URL;
  try {
    parsedInput = new URL(rawUrl);
  } catch {
    res.status(400).json({ error: 'Format URL tidak valid.' });
    return;
  }

  try {
    await assertSafePublicUrl(parsedInput, false);
  } catch (err: any) {
    res.status(400).json({ error: err?.message || 'URL tidak didukung untuk proxy unduhan.' });
    return;
  }

  const normalized = parseGoogleDriveUrl(rawUrl, rawRequestedExt);
  const targetUrl = normalized.directUrl || rawUrl;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  req.on?.('close', () => {
    if (!res.writableEnded) controller.abort();
  });

  try {
    let { response: upstreamRes, finalUrl, requiresAuthRedirect } = await fetchWithSafeRedirects(targetUrl, controller.signal);

    // If a Google Docs/Sheets/Slides item was shared with a `drive.google.com/file/d/<ID>/view` URL,
    // `/uc?export=download` returns 404. Automatically probe Google Workspace export endpoints!
    if (normalized.kind === 'file' && normalized.fileId && upstreamRes.status === 404) {
      const id = encodeURIComponent(normalized.fileId);
      const docUrl = `https://docs.google.com/document/d/${id}/export?format=${normalizedRequestedExt === 'docx' || normalizedRequestedExt === 'doc' ? 'docx' : 'pdf'}`;
      const sheetUrl = `https://docs.google.com/spreadsheets/d/${id}/export?format=${normalizedRequestedExt === 'csv' ? 'csv' : normalizedRequestedExt === 'pdf' ? 'pdf' : 'xlsx'}`;
      const slideUrl = `https://docs.google.com/presentation/d/${id}/export/${normalizedRequestedExt === 'pptx' || normalizedRequestedExt === 'ppt' ? 'pptx' : 'pdf'}`;

      const probeOrder =
        normalizedRequestedExt === 'xlsx' || normalizedRequestedExt === 'xls' || normalizedRequestedExt === 'csv'
          ? [sheetUrl, docUrl, slideUrl]
          : normalizedRequestedExt === 'pptx' || normalizedRequestedExt === 'ppt'
            ? [slideUrl, docUrl, sheetUrl]
            : [docUrl, sheetUrl, slideUrl];

      for (const candidate of probeOrder) {
        const probe = await fetchWithSafeRedirects(candidate, controller.signal);
        const probeType = (probe.response.headers.get('content-type') || '').toLowerCase();
        if (probe.response.ok && !probeType.includes('text/html')) {
          upstreamRes = probe.response;
          finalUrl = probe.finalUrl;
          requiresAuthRedirect = probe.requiresAuthRedirect;
          break;
        }
      }
    }

    if (requiresAuthRedirect) {
      clearTimeout(timeout);
      res.setHeader('Cache-Control', 'no-store');
      res.status(403).json({
        error: 'File Google Drive masih bersifat pribadi. Ubah akses berbagi menjadi "Siapa saja yang memiliki link".',
        fallbackUrl: rawUrl,
      });
      return;
    }

    // Handle Google Drive virus-scan confirmation HTML page if encountered
    const initialContentType = (upstreamRes.headers.get('content-type') || '').toLowerCase();
    if (initialContentType.includes('text/html')) {
      const htmlText = await upstreamRes.text();
      const confirmUrl = upstreamRes.ok ? extractDriveConfirmUrl(htmlText, finalUrl) : null;

      if (confirmUrl) {
        const secondAttempt = await fetchWithSafeRedirects(confirmUrl, controller.signal);
        if (secondAttempt.requiresAuthRedirect) {
          clearTimeout(timeout);
          res.setHeader('Cache-Control', 'no-store');
          res.status(403).json({
            error: 'File Google Drive memerlukan login atau izin akses publik.',
            fallbackUrl: rawUrl,
          });
          return;
        }
        upstreamRes = secondAttempt.response;
        finalUrl = secondAttempt.finalUrl;
      } else {
        clearTimeout(timeout);
        const analyzed = analyzeDriveHtmlError(htmlText, upstreamRes.status);
        res.setHeader('Cache-Control', 'no-store');
        res.status(analyzed.status).json({
          error: analyzed.message,
          fallbackUrl: rawUrl,
        });
        return;
      }
    }

    const finalContentType = (upstreamRes.headers.get('content-type') || 'application/octet-stream').toLowerCase();
    if (finalContentType.includes('text/html')) {
      const htmlText = await upstreamRes.text().catch(() => '');
      clearTimeout(timeout);
      const analyzed = analyzeDriveHtmlError(htmlText, upstreamRes.status);
      res.setHeader('Cache-Control', 'no-store');
      res.status(analyzed.status).json({
        error: analyzed.message,
        fallbackUrl: rawUrl,
      });
      return;
    }

    if (!upstreamRes.ok || !upstreamRes.body) {
      clearTimeout(timeout);
      res.setHeader('Cache-Control', 'no-store');
      res.status(upstreamRes.status >= 400 ? upstreamRes.status : 502).json({
        error: upstreamRes.status === 404
          ? 'File tidak ditemukan. Periksa kembali tautan yang disematkan.'
          : 'Server penyimpanan gagal memberikan berkas unduhan.',
        fallbackUrl: rawUrl,
      });
      return;
    }

    // On Vercel serverless, avoid 4.5MB response payload limits
    const contentLengthHeader = upstreamRes.headers.get('content-length');
    const contentLength = contentLengthHeader ? Number(contentLengthHeader) : 0;
    if (process.env.VERCEL && contentLength > 4 * 1024 * 1024) {
      clearTimeout(timeout);
      if (isVerifiedFetch) {
        res.status(413).json({
          error: 'Ukuran file melebihi batas proxy serverless, mengalihkan ke unduhan langsung.',
          redirectUrl: finalUrl,
        });
      } else {
        res.setHeader('Location', finalUrl);
        res.status(302).end();
      }
      return;
    }

    // Read initial head bytes BEFORE sending headers to validate non-HTML & sniff binary magic bytes
    const reader = (upstreamRes.body as unknown as { getReader(): ReadableStreamDefaultReader<Uint8Array> }).getReader();
    const { head, done: initialDone } = await readInitialHeadChunk(reader, 4096);

    if (head.byteLength === 0) {
      clearTimeout(timeout);
      res.setHeader('Cache-Control', 'no-store');
      res.status(422).json({
        error: 'File hasil unduhan kosong atau tidak dapat dibaca.',
        fallbackUrl: rawUrl,
      });
      return;
    }

    if (isLikelyHtmlBuffer(head)) {
      await reader.cancel().catch(() => {});
      clearTimeout(timeout);
      const sampleHtml = Buffer.from(head).toString('utf8');
      const analyzed = analyzeDriveHtmlError(sampleHtml, upstreamRes.status);
      res.setHeader('Cache-Control', 'no-store');
      res.status(analyzed.status).json({
        error: analyzed.message,
        fallbackUrl: rawUrl,
      });
      return;
    }

    const upstreamDisposition = upstreamRes.headers.get('content-disposition');
    const upstreamFilename = parseUpstreamFilename(upstreamDisposition);
    const mimeBase = finalContentType.split(';')[0].trim();

    const upstreamExt = extractKnownExtension(upstreamFilename);
    const mimeExt = mimeBase && mimeBase !== 'application/octet-stream' && mimeBase !== 'application/binary'
      ? (MIME_TO_EXT[mimeBase] || '')
      : '';
    const sniffed = sniffBufferType(head, normalizedRequestedExt);

    // Authoritative extension from real binary / upstream response first, only then hint
    const authoritativeExt = upstreamExt || mimeExt || sniffed?.ext || '';
    const detectedExt = authoritativeExt || (normalizedRequestedExt ? `.${normalizedRequestedExt}` : '');

    let finalFilename = upstreamFilename ? sanitizeFilename(upstreamFilename) : 'dokumen_unduhan';
    if (requestedFilename) {
      const cleanReq = sanitizeFilename(requestedFilename);
      if (cleanReq) {
        const reqExt = extractKnownExtension(cleanReq);
        if (authoritativeExt) {
          const compatibleJpeg =
            (reqExt === '.jpg' || reqExt === '.jpeg') &&
            (authoritativeExt === '.jpg' || authoritativeExt === '.jpeg');
          if (!reqExt) {
            finalFilename = `${cleanReq}${authoritativeExt}`;
          } else if (reqExt !== authoritativeExt && !compatibleJpeg) {
            finalFilename = `${stripKnownExtension(cleanReq)}${authoritativeExt}`;
          } else {
            finalFilename = cleanReq;
          }
        } else {
          finalFilename = reqExt || !detectedExt ? cleanReq : `${cleanReq}${detectedExt}`;
        }
      }
    } else if (!extractKnownExtension(finalFilename) && detectedExt) {
      finalFilename = `${finalFilename}${detectedExt}`;
    }

    const resolvedMime =
      mimeBase && mimeBase !== 'application/octet-stream' && mimeBase !== 'application/binary'
        ? mimeBase
        : sniffed?.mime || EXT_TO_MIME[detectedExt] || 'application/octet-stream';

    const asciiFallback = finalFilename.replace(/[^\x20-\x7E]/g, '_') || 'dokumen_unduhan';
    const encodedUtf8 = encodeURIComponent(finalFilename).replace(/['()]/g, escape).replace(/\*/g, '%2A');

    res.setHeader('Content-Type', resolvedMime);
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${asciiFallback.replace(/"/g, '')}"; filename*=UTF-8''${encodedUtf8}`
    );
    if (contentLength > 0) {
      res.setHeader('Content-Length', String(contentLength));
    }
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const writeChunk = async (chunk: Uint8Array) => {
      if (res.writableEnded || res.destroyed) return;
      const canContinue = res.write(Buffer.from(chunk));
      if (!canContinue) {
        await new Promise<void>((resolve) => {
          res.once('drain', resolve);
        });
      }
    };

    await writeChunk(head);

    if (!initialDone) {
      while (!res.writableEnded && !res.destroyed) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value && value.byteLength > 0) {
          await writeChunk(value);
        }
      }
    }

    clearTimeout(timeout);
    if (!res.writableEnded) {
      res.end();
    }
  } catch (error: any) {
    clearTimeout(timeout);
    if (!res.headersSent) {
      res.setHeader('Cache-Control', 'no-store');
      res.status(502).json({
        error: error?.name === 'AbortError'
          ? 'Waktu koneksi habis saat mengunduh file. Silakan coba lagi.'
          : 'Gagal mengambil berkas dari sumber tautan.',
        fallbackUrl: rawUrl,
      });
    } else if (!res.writableEnded) {
      res.end();
    }
  }
}

import { lookup } from 'node:dns/promises';
import net from 'node:net';
import type { ReadableStreamDefaultReader } from 'node:stream/web';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const ALLOWED_INITIAL_HOSTS = new Set([
  'drive.google.com',
  'drive.usercontent.google.com',
  'docs.google.com',
  'dropbox.com',
  'www.dropbox.com',
  'dl.dropboxusercontent.com',
]);

const KNOWN_EXTENSIONS = new Set([
  'pdf',
  'doc',
  'docx',
  'xls',
  'xlsx',
  'ppt',
  'pptx',
  'odt',
  'ods',
  'odp',
  'zip',
  'rar',
  '7z',
  'txt',
  'csv',
  'rtf',
  'jpg',
  'jpeg',
  'png',
  'webp',
  'gif',
  'svg',
  'mp3',
  'mp4',
  'wav',
  'epub',
]);

const EXTENSION_ALIASES: Record<string, string> = {
  pdf: 'pdf',
  doc: 'doc',
  docx: 'docx',
  word: 'docx',
  msword: 'docx',
  document: 'docx',
  xls: 'xls',
  xlsx: 'xlsx',
  excel: 'xlsx',
  spreadsheet: 'xlsx',
  sheets: 'xlsx',
  ppt: 'ppt',
  pptx: 'pptx',
  powerpoint: 'pptx',
  presentation: 'pptx',
  slides: 'pptx',
  odt: 'odt',
  ods: 'ods',
  odp: 'odp',
  zip: 'zip',
  rar: 'rar',
  '7z': '7z',
  txt: 'txt',
  text: 'txt',
  csv: 'csv',
  rtf: 'rtf',
  jpg: 'jpg',
  jpeg: 'jpeg',
  png: 'png',
  webp: 'webp',
  gif: 'gif',
  svg: 'svg',
  mp3: 'mp3',
  mp4: 'mp4',
  wav: 'wav',
  epub: 'epub',
};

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

function normalizeFileExtension(fileType?: string): string {
  const raw = (fileType || '').toLowerCase().trim().replace(/^\.+/, '');
  if (!raw) return '';
  if (EXTENSION_ALIASES[raw]) return EXTENSION_ALIASES[raw];

  const cleaned = raw.replace(/[^a-z0-9]/g, '');
  if (EXTENSION_ALIASES[cleaned]) return EXTENSION_ALIASES[cleaned];
  if (KNOWN_EXTENSIONS.has(cleaned)) return cleaned;

  const tokens = raw.split(/[^a-z0-9]+/).filter(Boolean);
  for (const token of tokens) {
    if (EXTENSION_ALIASES[token]) return EXTENSION_ALIASES[token];
    if (KNOWN_EXTENSIONS.has(token)) return token;
  }
  return '';
}

function extractKnownExtension(name?: string | null): string {
  if (!name) return '';
  const clean = name.split('?')[0].split('#')[0].trim();
  const match = clean.match(/\.([a-zA-Z0-9]{1,8})$/);
  if (!match?.[1]) return '';
  const ext = match[1].toLowerCase();
  return KNOWN_EXTENSIONS.has(ext) ? `.${ext}` : '';
}

function stripKnownExtension(name: string): string {
  const ext = extractKnownExtension(name);
  if (!ext) return name;
  return name.slice(0, -ext.length).trim();
}

function parseSourceUrl(rawUrl: string, preferredType?: string): {
  isDrive: boolean;
  kind: 'file' | 'document' | 'spreadsheets' | 'presentation' | 'drawings' | 'external' | null;
  fileId: string | null;
  directUrl: string;
} {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { isDrive: false, kind: null, fileId: null, directUrl: rawUrl };
  }

  const host = parsed.hostname.toLowerCase();
  const path = parsed.pathname;
  const normalizedExt = normalizeFileExtension(preferredType);
  const typeHint = (preferredType || '').toLowerCase().trim();
  const resourceKey = parsed.searchParams.get('resourcekey');
  const resourceSuffix = resourceKey ? `&resourcekey=${encodeURIComponent(resourceKey)}` : '';

  if (host === 'drive.google.com') {
    const fileMatch = path.match(/\/file\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/i);
    if (fileMatch?.[1]) {
      const fileId = fileMatch[1];
      return {
        isDrive: true,
        kind: 'file',
        fileId,
        directUrl: `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}&confirm=t${resourceSuffix}`,
      };
    }

    const queryId = parsed.searchParams.get('id');
    if (
      queryId &&
      /^[a-zA-Z0-9_-]+$/.test(queryId) &&
      (/^\/open$/i.test(path) || /^\/uc$/i.test(path) || /^\/u\/\d+\/uc$/i.test(path))
    ) {
      return {
        isDrive: true,
        kind: 'file',
        fileId: queryId,
        directUrl: `https://drive.google.com/uc?export=download&id=${encodeURIComponent(queryId)}&confirm=t${resourceSuffix}`,
      };
    }
  }

  if (host === 'drive.usercontent.google.com') {
    const queryId = parsed.searchParams.get('id');
    if (queryId && /^[a-zA-Z0-9_-]+$/.test(queryId)) {
      return {
        isDrive: true,
        kind: 'file',
        fileId: queryId,
        directUrl: `https://drive.usercontent.google.com/download?id=${encodeURIComponent(queryId)}&export=download&confirm=t${resourceSuffix}`,
      };
    }
  }

  if (host === 'docs.google.com') {
    const docMatch = path.match(/\/document\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/i);
    if (docMatch?.[1]) {
      const fileId = docMatch[1];
      const format =
        normalizedExt === 'docx' || normalizedExt === 'doc' || typeHint.includes('doc') || typeHint.includes('word')
          ? 'docx'
          : 'pdf';
      return {
        isDrive: true,
        kind: 'document',
        fileId,
        directUrl: `https://docs.google.com/document/d/${encodeURIComponent(fileId)}/export?format=${format}`,
      };
    }

    const sheetMatch = path.match(/\/spreadsheets\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/i);
    if (sheetMatch?.[1]) {
      const fileId = sheetMatch[1];
      const format =
        normalizedExt === 'pdf' || typeHint.includes('pdf')
          ? 'pdf'
          : normalizedExt === 'csv' || typeHint.includes('csv')
            ? 'csv'
            : 'xlsx';
      return {
        isDrive: true,
        kind: 'spreadsheets',
        fileId,
        directUrl: `https://docs.google.com/spreadsheets/d/${encodeURIComponent(fileId)}/export?format=${format}`,
      };
    }

    const slideMatch = path.match(/\/presentation\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/i);
    if (slideMatch?.[1]) {
      const fileId = slideMatch[1];
      const format =
        normalizedExt === 'pptx' || normalizedExt === 'ppt' || typeHint.includes('ppt')
          ? 'pptx'
          : 'pdf';
      return {
        isDrive: true,
        kind: 'presentation',
        fileId,
        directUrl: `https://docs.google.com/presentation/d/${encodeURIComponent(fileId)}/export/${format}`,
      };
    }

    const drawingMatch = path.match(/\/drawings\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/i);
    if (drawingMatch?.[1]) {
      const fileId = drawingMatch[1];
      const format = normalizedExt === 'pdf' || typeHint.includes('pdf') ? 'pdf' : 'png';
      return {
        isDrive: true,
        kind: 'drawings',
        fileId,
        directUrl: `https://docs.google.com/drawings/d/${encodeURIComponent(fileId)}/export/${format}`,
      };
    }
  }

  if (host === 'dropbox.com' || host === 'www.dropbox.com') {
    const dropboxUrl = new URL(parsed.toString());
    dropboxUrl.searchParams.set('dl', '1');
    return {
      isDrive: false,
      kind: 'external',
      fileId: null,
      directUrl: dropboxUrl.toString(),
    };
  }

  return { isDrive: false, kind: null, fileId: null, directUrl: rawUrl };
}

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
    if (a === 0 || a === 10 || a === 127 || a >= 224) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    return false;
  }

  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return true;
    if (lower.startsWith('fc') || lower.startsWith('fd')) return true;
    if (lower.startsWith('fe8') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) {
      return true;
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

  const resolved = await lookup(host, { all: true }).catch(() => null);
  if (!resolved || resolved.length === 0) {
    throw new Error('Domain tujuan tidak dapat dijangkau.');
  }
  for (const entry of resolved) {
    if (isPrivateOrReservedIp(entry.address)) {
      throw new Error('Host mengarah ke jaringan privat.');
    }
  }
}

function parseUpstreamFilename(contentDisposition: string | null): string | null {
  if (!contentDisposition) return null;

  const utf8Match = contentDisposition.match(/filename\*\s*=\s*UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim().replace(/^["']|["']$/g, ''));
    } catch {
      // fallback below
    }
  }

  const quotedMatch = contentDisposition.match(/filename\s*=\s*"([^"]+)"/i);
  if (quotedMatch?.[1]) return quotedMatch[1].trim();

  const plainMatch = contentDisposition.match(/filename\s*=\s*([^;\s]+)/i);
  if (plainMatch?.[1]) return plainMatch[1].trim().replace(/^["']|["']$/g, '');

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

  const confirmHrefMatch = html.match(/href\s*=\s*["'](\/uc\?[^"']*confirm=[^"']+)["']/i);
  if (confirmHrefMatch?.[1]) {
    return `https://drive.google.com${confirmHrefMatch[1].replace(/&amp;/g, '&')}`;
  }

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

function analyzeDriveHtmlError(html: string, status: number): { status: number; message: string; canFallbackDirect: boolean } {
  const lower = html.toLowerCase();
  if (
    lower.includes('servicelogin') ||
    lower.includes('accounts.google.com') ||
    lower.includes('you need access') ||
    lower.includes('request access') ||
    lower.includes('minta akses')
  ) {
    return {
      status: 403,
      message: 'File Google Drive masih bersifat pribadi. Ubah akses berbagi menjadi "Siapa saja yang memiliki link" agar dapat diunduh langsung.',
      canFallbackDirect: false,
    };
  }
  if (lower.includes('quota') || lower.includes('too many users have viewed or downloaded')) {
    return {
      status: 429,
      message: 'Batas unduhan Google Drive untuk file ini sedang penuh.',
      canFallbackDirect: true,
    };
  }
  if (lower.includes('/sorry/') || lower.includes('unusual traffic') || lower.includes('g-recaptcha')) {
    return {
      status: 429,
      message: 'Server dibatasi sementara oleh Google Drive, mengalihkan ke unduhan langsung.',
      canFallbackDirect: true,
    };
  }
  if (status === 404 || lower.includes('error 404') || lower.includes('not found') || lower.includes('file does not exist')) {
    return {
      status: 404,
      message: 'File tidak ditemukan di Google Drive (tautan mungkin salah atau sudah dihapus).',
      canFallbackDirect: false,
    };
  }
  return {
    status: 422,
    message: 'Tautan tidak menghasilkan file dokumen langsung. Pastikan tautan mengarah ke file publik yang valid.',
    canFallbackDirect: true,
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

  if (buf.length >= 5 && buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46 && buf[4] === 0x2d) {
    return { ext: '.pdf', mime: 'application/pdf' };
  }
  if (buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { ext: '.png', mime: 'image/png' };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: '.jpg', mime: 'image/jpeg' };
  }
  if (buf.length >= 6 && buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) {
    return { ext: '.gif', mime: 'image/gif' };
  }
  if (
    buf.length >= 12 &&
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
  ) {
    return { ext: '.webp', mime: 'image/webp' };
  }
  if (buf.length >= 7 && buf[0] === 0x52 && buf[1] === 0x61 && buf[2] === 0x72 && buf[3] === 0x21) {
    return { ext: '.rar', mime: 'application/vnd.rar' };
  }
  if (buf.length >= 6 && buf[0] === 0x37 && buf[1] === 0x7a && buf[2] === 0xbc && buf[3] === 0xaf && buf[4] === 0x27 && buf[5] === 0x1c) {
    return { ext: '.7z', mime: 'application/x-7z-compressed' };
  }
  if (
    buf.length >= 8 &&
    buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0 &&
    buf[4] === 0xa1 && buf[5] === 0xb1 && buf[6] === 0x1a && buf[7] === 0xe1
  ) {
    if (preferredExt === 'xls') return { ext: '.xls', mime: 'application/vnd.ms-excel' };
    if (preferredExt === 'ppt') return { ext: '.ppt', mime: 'application/vnd.ms-powerpoint' };
    return { ext: '.doc', mime: 'application/msword' };
  }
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

async function readChunksUpTo(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  targetBytes: number
): Promise<{ buffer: Uint8Array; done: boolean; exceededLimit: boolean }> {
  const chunks: Uint8Array[] = [];
  let total = 0;
  let streamDone = false;

  while (total < targetBytes) {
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

  const exceededLimit = !streamDone && total >= targetBytes;
  if (chunks.length === 0) {
    return { buffer: new Uint8Array(0), done: streamDone, exceededLimit };
  }
  if (chunks.length === 1) {
    return { buffer: chunks[0], done: streamDone, exceededLimit };
  }

  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { buffer: combined, done: streamDone, exceededLimit };
}

function sendJson(res: any, status: number, body: Record<string, any>) {
  if (res.writableEnded) return;
  res.setHeader?.('Cache-Control', 'no-store');
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(status).json(body);
    return;
  }
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function getQueryParam(req: any, key: string): string {
  const qVal = req.query?.[key];
  if (typeof qVal === 'string') return qVal.trim();
  if (Array.isArray(qVal) && typeof qVal[0] === 'string') return qVal[0].trim();

  if (typeof req.url === 'string') {
    try {
      const parsed = new URL(req.url, 'http://localhost');
      return (parsed.searchParams.get(key) || '').trim();
    } catch {
      return '';
    }
  }
  return '';
}

export async function handleDownloadProxy(req: any, res: any): Promise<void> {
  const rawUrl = getQueryParam(req, 'url');
  const requestedFilename = getQueryParam(req, 'filename');
  const rawRequestedExt = getQueryParam(req, 'ext');
  const normalizedRequestedExt = normalizeFileExtension(rawRequestedExt);
  const isVerifiedFetch = req.headers?.['x-requested-download'] === '1';

  if (!rawUrl) {
    sendJson(res, 400, { error: 'Parameter url wajib diisi.' });
    return;
  }

  let parsedInput: URL;
  try {
    parsedInput = new URL(rawUrl);
  } catch {
    sendJson(res, 400, { error: 'Format URL tidak valid.' });
    return;
  }

  try {
    await assertSafePublicUrl(parsedInput, false);
  } catch (err: any) {
    sendJson(res, 400, { error: err?.message || 'URL tidak didukung untuk proxy unduhan.' });
    return;
  }

  const normalized = parseSourceUrl(rawUrl, rawRequestedExt);
  const targetUrl = normalized.directUrl || rawUrl;

  const controller = new AbortController();
  const timeoutMs = process.env.VERCEL ? 8500 : 28000;
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  res.on?.('close', () => {
    if (!res.writableFinished && !res.writableEnded) {
      controller.abort();
    }
  });

  try {
    let { response: upstreamRes, finalUrl, requiresAuthRedirect } = await fetchWithSafeRedirects(targetUrl, controller.signal);

    // If native Google Docs/Sheets/Slides was shared via `drive.google.com/file/d/<ID>/view`,
    // `/uc?export=download` returns 404; probe Workspace export endpoints automatically.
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
      sendJson(res, 403, {
        error: 'File Google Drive masih bersifat pribadi. Ubah akses berbagi menjadi "Siapa saja yang memiliki link".',
        fallbackUrl: rawUrl,
      });
      return;
    }

    const initialContentType = (upstreamRes.headers.get('content-type') || '').toLowerCase();
    if (initialContentType.includes('text/html')) {
      const htmlText = await upstreamRes.text();
      const confirmUrl = upstreamRes.ok ? extractDriveConfirmUrl(htmlText, finalUrl) : null;

      if (confirmUrl) {
        const secondAttempt = await fetchWithSafeRedirects(confirmUrl, controller.signal);
        if (secondAttempt.requiresAuthRedirect) {
          clearTimeout(timeout);
          sendJson(res, 403, {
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
        sendJson(res, analyzed.status, {
          error: analyzed.message,
          fallbackUrl: rawUrl,
          redirectUrl: analyzed.canFallbackDirect ? targetUrl : undefined,
        });
        return;
      }
    }

    const finalContentType = (upstreamRes.headers.get('content-type') || 'application/octet-stream').toLowerCase();
    if (finalContentType.includes('text/html')) {
      const htmlText = await upstreamRes.text().catch(() => '');
      clearTimeout(timeout);
      const analyzed = analyzeDriveHtmlError(htmlText, upstreamRes.status);
      sendJson(res, analyzed.status, {
        error: analyzed.message,
        fallbackUrl: rawUrl,
        redirectUrl: analyzed.canFallbackDirect ? (finalUrl || targetUrl) : undefined,
      });
      return;
    }

    if (!upstreamRes.ok || !upstreamRes.body) {
      clearTimeout(timeout);
      sendJson(res, upstreamRes.status >= 400 ? upstreamRes.status : 502, {
        error: upstreamRes.status === 404
          ? 'File tidak ditemukan. Periksa kembali tautan yang disematkan.'
          : 'Server penyimpanan gagal memberikan berkas unduhan.',
        fallbackUrl: rawUrl,
        redirectUrl: upstreamRes.status !== 404 ? (finalUrl || targetUrl) : undefined,
      });
      return;
    }

    const VERCEL_SAFE_MAX_BYTES = 4 * 1024 * 1024;
    const isVercel = Boolean(process.env.VERCEL);
    const contentLengthHeader = upstreamRes.headers.get('content-length');
    const contentLength = contentLengthHeader ? Number(contentLengthHeader) : 0;

    if (isVercel && contentLength > VERCEL_SAFE_MAX_BYTES) {
      clearTimeout(timeout);
      if (isVerifiedFetch) {
        sendJson(res, 413, {
          error: 'Ukuran file melebihi batas proxy serverless, mengalihkan ke unduhan langsung.',
          redirectUrl: finalUrl || targetUrl,
        });
      } else {
        res.setHeader('Location', finalUrl || targetUrl);
        res.statusCode = 302;
        res.end();
      }
      return;
    }

    const reader = (upstreamRes.body as unknown as { getReader(): ReadableStreamDefaultReader<Uint8Array> }).getReader();
    // On Vercel when Content-Length is omitted/unknown, buffer up to 4MB before writing
    // so files >4MB never hit Vercel's 4.5MB mid-stream truncation.
    const initialReadTarget = isVercel && contentLength === 0 ? VERCEL_SAFE_MAX_BYTES + 1 : 4096;
    const { buffer: head, done: initialDone, exceededLimit } = await readChunksUpTo(reader, initialReadTarget);

    if (isVercel && contentLength === 0 && exceededLimit) {
      await reader.cancel().catch(() => {});
      clearTimeout(timeout);
      if (isVerifiedFetch) {
        sendJson(res, 413, {
          error: 'Ukuran file melebihi batas proxy serverless, mengalihkan ke unduhan langsung.',
          redirectUrl: finalUrl || targetUrl,
        });
      } else {
        res.setHeader('Location', finalUrl || targetUrl);
        res.statusCode = 302;
        res.end();
      }
      return;
    }

    if (head.byteLength === 0) {
      clearTimeout(timeout);
      sendJson(res, 422, {
        error: 'File hasil unduhan kosong atau tidak dapat dibaca.',
        fallbackUrl: rawUrl,
      });
      return;
    }

    if (isLikelyHtmlBuffer(head)) {
      await reader.cancel().catch(() => {});
      clearTimeout(timeout);
      const sampleHtml = Buffer.from(head.subarray(0, 4096)).toString('utf8');
      const analyzed = analyzeDriveHtmlError(sampleHtml, upstreamRes.status);
      sendJson(res, analyzed.status, {
        error: analyzed.message,
        fallbackUrl: rawUrl,
        redirectUrl: analyzed.canFallbackDirect ? (finalUrl || targetUrl) : undefined,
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
    } else if (initialDone) {
      res.setHeader('Content-Length', String(head.byteLength));
    }
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const writeChunk = async (chunk: Uint8Array) => {
      if (res.writableEnded || res.destroyed) return;
      const canContinue = res.write(Buffer.from(chunk));
      if (!canContinue && typeof res.once === 'function') {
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
      sendJson(res, 502, {
        error: error?.name === 'AbortError'
          ? 'Waktu koneksi habis saat mengunduh file.'
          : 'Gagal mengambil berkas dari sumber tautan.',
        fallbackUrl: rawUrl,
        redirectUrl: targetUrl,
      });
    } else if (!res.writableEnded) {
      res.end();
    }
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }
  return handleDownloadProxy(req, res);
}

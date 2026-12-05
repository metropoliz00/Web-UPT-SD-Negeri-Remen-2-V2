export interface ParsedDriveInfo {
  isDrive: boolean;
  isSupportedCloud?: boolean;
  kind: 'file' | 'document' | 'spreadsheets' | 'presentation' | 'drawings' | 'external' | null;
  fileId: string | null;
  directUrl: string;
}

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

const MIME_TO_CLIENT_EXT: Record<string, string> = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.ms-excel': 'xls',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.ms-powerpoint': 'ppt',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
  'application/vnd.oasis.opendocument.text': 'odt',
  'application/vnd.oasis.opendocument.spreadsheet': 'ods',
  'application/vnd.oasis.opendocument.presentation': 'odp',
  'application/zip': 'zip',
  'application/x-zip-compressed': 'zip',
  'application/x-rar-compressed': 'rar',
  'application/vnd.rar': 'rar',
  'application/x-7z-compressed': '7z',
  'text/plain': 'txt',
  'text/csv': 'csv',
  'application/rtf': 'rtf',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
  'audio/mpeg': 'mp3',
  'video/mp4': 'mp4',
  'audio/wav': 'wav',
  'application/epub+zip': 'epub',
};

export function normalizeFileExtension(fileType?: string): string {
  const raw = (fileType || '').toLowerCase().trim().replace(/^\.+/, '');
  if (!raw) return '';

  if (EXTENSION_ALIASES[raw]) {
    return EXTENSION_ALIASES[raw];
  }

  const cleaned = raw.replace(/[^a-z0-9]/g, '');
  if (EXTENSION_ALIASES[cleaned]) {
    return EXTENSION_ALIASES[cleaned];
  }
  if (KNOWN_EXTENSIONS.has(cleaned)) {
    return cleaned;
  }

  // Handle descriptive labels like "Dokumen Word (DOCX)" or "File PDF"
  const tokens = raw.split(/[^a-z0-9]+/).filter(Boolean);
  for (const token of tokens) {
    if (EXTENSION_ALIASES[token]) return EXTENSION_ALIASES[token];
    if (KNOWN_EXTENSIONS.has(token)) return token;
  }

  return '';
}

export function extractKnownExtension(name?: string | null): string {
  if (!name) return '';
  const clean = name.split('?')[0].split('#')[0].trim();
  const match = clean.match(/\.([a-zA-Z0-9]{1,8})$/);
  if (!match?.[1]) return '';
  const ext = match[1].toLowerCase();
  return KNOWN_EXTENSIONS.has(ext) ? `.${ext}` : '';
}

export function stripKnownExtension(name: string): string {
  const ext = extractKnownExtension(name);
  if (!ext) return name;
  return name.slice(0, -ext.length).trim();
}

function isProxiedExternalHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (
    host === 'dropbox.com' ||
    host === 'www.dropbox.com' ||
    host === 'dl.dropboxusercontent.com'
  ) {
    return true;
  }
  if (host.endsWith('.supabase.co')) return true;
  return false;
}

/**
 * Extracts Google Drive / Google Docs file ID and converts share/view links
 * into direct-download URLs. Folder links are intentionally excluded because
 * Google Drive does not support single-file direct downloads for folders.
 */
export function parseGoogleDriveUrl(rawUrl?: string, preferredType?: string): ParsedDriveInfo {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed || trimmed === '#') {
    return { isDrive: false, kind: null, fileId: null, directUrl: trimmed };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { isDrive: false, kind: null, fileId: null, directUrl: trimmed };
  }

  const host = parsed.hostname.toLowerCase();
  const path = parsed.pathname;
  const normalizedExt = normalizeFileExtension(preferredType);
  const typeHint = (preferredType || '').toLowerCase().trim();
  const resourceKey = parsed.searchParams.get('resourcekey');
  const resourceSuffix = resourceKey ? `&resourcekey=${encodeURIComponent(resourceKey)}` : '';

  // 1. Google Drive: https://drive.google.com/...
  if (host === 'drive.google.com') {
    // Ignore folders
    if (/\/drive\/(?:u\/\d+\/)?folders\//i.test(path) || /\/folderview/i.test(path)) {
      return { isDrive: false, kind: null, fileId: null, directUrl: trimmed };
    }

    // /file/d/<ID>/view or /file/u/0/d/<ID>/view or /a/<domain>/file/d/<ID>/view
    const fileMatch = path.match(/\/file\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/i);
    if (fileMatch?.[1]) {
      const fileId = fileMatch[1];
      return {
        isDrive: true,
        isSupportedCloud: true,
        kind: 'file',
        fileId,
        directUrl: `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}&confirm=t${resourceSuffix}`,
      };
    }

    // /open?id=<ID> or /uc?id=<ID>&export=...
    const queryId = parsed.searchParams.get('id');
    if (
      queryId &&
      /^[a-zA-Z0-9_-]+$/.test(queryId) &&
      (/^\/open$/i.test(path) || /^\/uc$/i.test(path) || /^\/u\/\d+\/uc$/i.test(path))
    ) {
      return {
        isDrive: true,
        isSupportedCloud: true,
        kind: 'file',
        fileId: queryId,
        directUrl: `https://drive.google.com/uc?export=download&id=${encodeURIComponent(queryId)}&confirm=t${resourceSuffix}`,
      };
    }
  }

  // 2. Google Drive Usercontent: https://drive.usercontent.google.com/download?id=<ID>...
  if (host === 'drive.usercontent.google.com') {
    const queryId = parsed.searchParams.get('id');
    if (queryId && /^[a-zA-Z0-9_-]+$/.test(queryId)) {
      return {
        isDrive: true,
        isSupportedCloud: true,
        kind: 'file',
        fileId: queryId,
        directUrl: `https://drive.usercontent.google.com/download?id=${encodeURIComponent(queryId)}&export=download&confirm=t${resourceSuffix}`,
      };
    }
  }

  // 3. Google Docs / Sheets / Slides / Drawings: https://docs.google.com/...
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
        isSupportedCloud: true,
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
        isSupportedCloud: true,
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
        isSupportedCloud: true,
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
        isSupportedCloud: true,
        kind: 'drawings',
        fileId,
        directUrl: `https://docs.google.com/drawings/d/${encodeURIComponent(fileId)}/export/${format}`,
      };
    }
  }

  // 4. Dropbox share links -> dl=1
  if (host === 'dropbox.com' || host === 'www.dropbox.com') {
    const dropboxUrl = new URL(parsed.toString());
    dropboxUrl.searchParams.set('dl', '1');
    return {
      isDrive: false,
      isSupportedCloud: true,
      kind: 'external',
      fileId: null,
      directUrl: dropboxUrl.toString(),
    };
  }

  if (parsed.protocol === 'https:' && isProxiedExternalHost(host)) {
    return {
      isDrive: false,
      isSupportedCloud: true,
      kind: 'external',
      fileId: null,
      directUrl: trimmed,
    };
  }

  return { isDrive: false, isSupportedCloud: false, kind: null, fileId: null, directUrl: trimmed };
}

export function isGoogleDriveUrl(url?: string): boolean {
  return parseGoogleDriveUrl(url).isDrive;
}

export function getDirectDriveDownloadUrl(url?: string, preferredType?: string): string {
  return parseGoogleDriveUrl(url, preferredType).directUrl;
}

export function buildDownloadFilename(title?: string, fileType?: string, fallbackUrl?: string): string {
  const cleanTitle = (title || 'dokumen_unduhan')
    .replace(/[\\/:*?"<>|\r\n\0]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const base = cleanTitle || 'dokumen_unduhan';
  if (extractKnownExtension(base)) {
    return base;
  }

  const normalizedExt = normalizeFileExtension(fileType);
  if (normalizedExt) {
    return `${base}.${normalizedExt}`;
  }

  const urlExt = extractKnownExtension(fallbackUrl);
  if (urlExt) {
    return `${base}${urlExt}`;
  }

  return base;
}

/**
 * Returns the href to use for Download actions.
 * For Google Drive / Docs and supported cloud storage links, routes through
 * same-origin `/api/download` so files stream cleanly with validated binary content
 * and accurate Content-Disposition filename + extension.
 */
export function getDownloadActionUrl(url?: string, title?: string, fileType?: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed || trimmed === '#') return '';
  if (/^(javascript|vbscript):/i.test(trimmed)) return '';

  const parsed = parseGoogleDriveUrl(trimmed, fileType);
  if (parsed.isDrive || parsed.isSupportedCloud) {
    const params = new URLSearchParams();
    params.set('url', parsed.directUrl);
    if (title && title.trim()) {
      params.set('filename', title.trim());
    }
    const normExt = normalizeFileExtension(fileType);
    if (normExt) {
      params.set('ext', normExt);
    }
    return `/api/download?${params.toString()}`;
  }

  return trimmed;
}

export function parseFilenameFromContentDisposition(header: string | null): string | null {
  if (!header) return null;

  const utf8Match = header.match(/filename\*\s*=\s*UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim().replace(/^["']|["']$/g, ''));
    } catch {
      // Fallback below
    }
  }

  const quotedMatch = header.match(/filename\s*=\s*"([^"]+)"/i);
  if (quotedMatch?.[1]) {
    return quotedMatch[1].trim();
  }

  const plainMatch = header.match(/filename\s*=\s*([^;\s]+)/i);
  if (plainMatch?.[1]) {
    return plainMatch[1].trim().replace(/^["']|["']$/g, '');
  }

  return null;
}

function sniffClientBuffer(bytes: Uint8Array, preferredExt?: string): { isHtml: boolean; ext: string } {
  if (bytes.length === 0) {
    return { isHtml: false, ext: '' };
  }

  // Inspect leading UTF-8 text for HTML pages accidentally served with 200 OK
  const decoder = new TextDecoder('utf-8', { fatal: false });
  const headText = decoder.decode(bytes.subarray(0, Math.min(bytes.length, 512)))
    .replace(/^\uFEFF/, '')
    .trimStart()
    .toLowerCase();

  if (
    headText.startsWith('<!doctype html') ||
    headText.startsWith('<html') ||
    headText.startsWith('<head') ||
    headText.startsWith('<script')
  ) {
    return { isHtml: true, ext: '' };
  }

  // %PDF-
  if (bytes.length >= 5 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d) {
    return { isHtml: false, ext: '.pdf' };
  }
  // PNG
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return { isHtml: false, ext: '.png' };
  }
  // JPEG
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { isHtml: false, ext: '.jpg' };
  }
  // ZIP / OOXML (DOCX / XLSX / PPTX)
  if (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) {
    const ascii = decoder.decode(bytes);
    if (ascii.includes('word/')) return { isHtml: false, ext: '.docx' };
    if (ascii.includes('xl/')) return { isHtml: false, ext: '.xlsx' };
    if (ascii.includes('ppt/')) return { isHtml: false, ext: '.pptx' };
    const norm = normalizeFileExtension(preferredExt);
    if (norm && ['docx', 'xlsx', 'pptx', 'odt', 'ods', 'odp', 'epub', 'zip'].includes(norm)) {
      return { isHtml: false, ext: `.${norm}` };
    }
    return { isHtml: false, ext: '.zip' };
  }

  return { isHtml: false, ext: '' };
}

function triggerAnchorDownload(href: string, downloadName?: string, openNewTab?: boolean) {
  const a = document.createElement('a');
  a.href = href;
  if (downloadName && !openNewTab) {
    a.download = downloadName;
  }
  if (openNewTab) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export interface VerifiedDownloadResult {
  ok: boolean;
  error?: string;
}

export async function triggerVerifiedDownload(options: {
  url?: string;
  title?: string;
  fileType?: string;
}): Promise<VerifiedDownloadResult> {
  const rawUrl = (options.url || '').trim();
  if (!rawUrl || rawUrl === '#' || /^(javascript|vbscript):/i.test(rawUrl)) {
    return { ok: false, error: 'Tautan berkas belum tersedia atau tidak valid.' };
  }

  const actionUrl = getDownloadActionUrl(rawUrl, options.title, options.fileType);
  if (!actionUrl) {
    return { ok: false, error: 'Tautan unduhan tidak valid.' };
  }

  const parsedCloud = parseGoogleDriveUrl(rawUrl, options.fileType);
  const directFallbackUrl =
    parsedCloud.kind === 'file' && parsedCloud.fileId
      ? `https://drive.usercontent.google.com/download?id=${encodeURIComponent(parsedCloud.fileId)}&export=download&confirm=t`
      : parsedCloud.directUrl || rawUrl;

  // Same-origin /api/download proxy: fetch, validate headers + magic bytes, save with authoritative extension
  if (actionUrl.startsWith('/api/download')) {
    try {
      const response = await fetch(actionUrl, {
        method: 'GET',
        headers: { 'X-Requested-Download': '1' },
      });

      const contentType = (response.headers.get('content-type') || '').toLowerCase();

      if (!response.ok) {
        if (contentType.includes('application/json')) {
          const payload = await response.json().catch(() => null);
          if (payload?.redirectUrl && (response.status === 413 || response.status === 429 || response.status >= 500)) {
            triggerAnchorDownload(payload.redirectUrl, undefined, true);
            return { ok: true };
          }
          // Explicit 403 private or 404 deleted file -> surface clear message
          if (response.status === 400 || response.status === 403 || response.status === 404) {
            return {
              ok: false,
              error: payload?.error || 'Berkas Google Drive tidak ditemukan atau belum disetel ke akses publik.',
            };
          }
          // Other proxy errors with redirect hint -> fallback directly to Google CDN
          if (payload?.redirectUrl) {
            triggerAnchorDownload(payload.redirectUrl, undefined, true);
            return { ok: true };
          }
          if (payload?.error) {
            return { ok: false, error: payload.error };
          }
        }

        // Non-JSON error (e.g. Vercel serverless 500/502/504/413/404 SPA fallback) ->
        // transparently fall back to direct Google CDN download in user's browser.
        if (directFallbackUrl && /^https?:\/\//i.test(directFallbackUrl)) {
          triggerAnchorDownload(directFallbackUrl, undefined, true);
          return { ok: true };
        }
        return { ok: false, error: 'Gagal mengunduh berkas dari Google Drive.' };
      }

      if (contentType.includes('text/html') || contentType.includes('application/json')) {
        if (directFallbackUrl && /^https?:\/\//i.test(directFallbackUrl)) {
          triggerAnchorDownload(directFallbackUrl, undefined, true);
          return { ok: true };
        }
        return {
          ok: false,
          error: 'Tautan tidak menghasilkan file langsung (kemungkinan file bersifat pribadi atau membutuhkan izin akses).',
        };
      }

      const blob = await response.blob();
      if (!blob || blob.size === 0) {
        return { ok: false, error: 'File hasil unduhan kosong (0 byte).' };
      }

      const headBuf = new Uint8Array(await blob.slice(0, 2048).arrayBuffer());
      const sniffed = sniffClientBuffer(headBuf, options.fileType);
      if (sniffed.isHtml) {
        if (directFallbackUrl && /^https?:\/\//i.test(directFallbackUrl)) {
          triggerAnchorDownload(directFallbackUrl, undefined, true);
          return { ok: true };
        }
        return {
          ok: false,
          error: 'File tidak dapat diunduh karena tautan mengembalikan halaman HTML, bukan dokumen.',
        };
      }

      const serverName = parseFilenameFromContentDisposition(response.headers.get('content-disposition'));
      const mimeExt = MIME_TO_CLIENT_EXT[contentType.split(';')[0].trim()] || '';
      const resolvedExt =
        extractKnownExtension(serverName) ||
        sniffed.ext ||
        (mimeExt ? `.${mimeExt}` : '');

      let finalFilename = serverName || buildDownloadFilename(options.title, resolvedExt.replace('.', '') || options.fileType, rawUrl);
      if (resolvedExt && !extractKnownExtension(finalFilename)) {
        finalFilename = `${finalFilename}${resolvedExt}`;
      }

      const objectUrl = URL.createObjectURL(blob);
      triggerAnchorDownload(objectUrl, finalFilename, false);
      window.setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 15000);

      return { ok: true };
    } catch {
      if (directFallbackUrl && /^https?:\/\//i.test(directFallbackUrl)) {
        triggerAnchorDownload(directFallbackUrl, undefined, true);
        return { ok: true };
      }
      return { ok: false, error: 'Terjadi gangguan koneksi saat mengunduh file. Silakan coba lagi.' };
    }
  }

  // Data URL: infer MIME extension accurately
  if (rawUrl.startsWith('data:')) {
    const mimeMatch = rawUrl.match(/^data:([^;,]+)/i);
    const mimeExt = mimeMatch?.[1] ? MIME_TO_CLIENT_EXT[mimeMatch[1].toLowerCase()] : '';
    const filename = buildDownloadFilename(options.title, mimeExt || options.fileType, rawUrl);
    triggerAnchorDownload(rawUrl, filename, false);
    return { ok: true };
  }

  // Same-origin static file or blob URL
  if (rawUrl.startsWith('/') || rawUrl.startsWith('blob:') || (typeof window !== 'undefined' && rawUrl.startsWith(window.location.origin))) {
    const filename = buildDownloadFilename(options.title, options.fileType, rawUrl);
    triggerAnchorDownload(rawUrl, filename, false);
    return { ok: true };
  }

  // External non-proxied direct file URL
  triggerAnchorDownload(actionUrl, undefined, true);
  return { ok: true };
}

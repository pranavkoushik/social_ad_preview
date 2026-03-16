// Detects if we're running on Vercel (production) or local dev
const isVercel = !window.location.port || window.location.port === '443' || window.location.port === '80';

export const API_BASE = isVercel ? '' : '';
export const UPLOADS_BASE = isVercel ? '' : 'http://localhost:3001';

// For Vercel, uploads go via base64 JSON; for local, via FormData to Express
export async function uploadFiles(files) {
  if (isVercel) {
    const fileData = await Promise.all(
      Array.from(files).map(async (file) => {
        const buffer = await file.arrayBuffer();
        const base64 = btoa(String.fromCharCode(...new Uint8Array(buffer)));
        return { name: file.name, data: base64, type: file.type };
      })
    );
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ files: fileData }),
    });
    return res.json();
  } else {
    const fd = new FormData();
    Array.from(files).forEach(f => fd.append('files', f));
    const res = await fetch('/api/upload/media', { method: 'POST', body: fd });
    return res.json();
  }
}

export async function uploadLogo(file) {
  if (isVercel) {
    const buffer = await file.arrayBuffer();
    const base64 = btoa(String.fromCharCode(...new Uint8Array(buffer)));
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ files: [{ name: file.name, data: base64, type: file.type }] }),
    });
    const data = await res.json();
    return { file: data.files[0] };
  } else {
    const fd = new FormData();
    fd.append('logo', file);
    const res = await fetch('/api/upload/logo', { method: 'POST', body: fd });
    return res.json();
  }
}

export function getImageUrl(path) {
  if (!path) return null;
  // If it's already an absolute URL, return as is
  if (path.startsWith('http')) return path;
  // For Vercel paths like /api/serve-upload?file=xxx, no prefix needed
  if (path.startsWith('/api/')) return path;
  // For local Express paths like /uploads/xxx
  return `${UPLOADS_BASE}${path}`;
}

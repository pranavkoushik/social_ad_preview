// In-memory upload store for Vercel serverless
// Maps filename -> { buffer, mimetype }
const uploads = new Map();

export function saveUpload(filename, buffer, mimetype) {
  uploads.set(filename, { buffer, mimetype });
}

export function getUpload(filename) {
  return uploads.get(filename) || null;
}

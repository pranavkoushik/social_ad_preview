import { getUpload } from './_uploads.js';

export default function handler(req, res) {
  const filename = req.query.file;
  if (!filename) return res.status(400).send('Missing file param');

  const upload = getUpload(filename);
  if (!upload) return res.status(404).send('File not found');

  res.setHeader('Content-Type', upload.mimetype);
  res.setHeader('Cache-Control', 'public, max-age=31536000');
  res.send(upload.buffer);
}

import crypto from 'crypto';
import { saveUpload } from './_uploads.js';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // For Vercel, we handle base64 encoded files from the frontend
    const { files } = req.body; // Array of { name, data (base64), type }

    if (!files || !files.length) {
      return res.status(400).json({ error: 'No files provided' });
    }

    const results = files.map(file => {
      const ext = file.name.split('.').pop();
      const filename = `${crypto.randomUUID()}.${ext}`;
      const buffer = Buffer.from(file.data, 'base64');
      saveUpload(filename, buffer, file.type);
      return {
        filename,
        originalName: file.name,
        path: `/api/serve-upload?file=${filename}`,
        size: buffer.length,
        mimetype: file.type,
      };
    });

    res.json({ success: true, files: results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

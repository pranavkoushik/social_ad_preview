import OpenAI from 'openai';
import crypto from 'crypto';
import { saveUpload } from './_uploads.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: 'Image generation failed', details: 'OPENAI_API_KEY is not configured on the server' });
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const { product_name, product_description, campaign_message, style } = req.body;

  if (!product_name) {
    return res.status(400).json({ error: 'product_name is required' });
  }

  const prompt = buildPrompt(product_name, product_description, campaign_message, style);

  try {
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt,
      n: 1,
      size: '1024x1024',
      quality: 'standard',
    });

    const imageUrl = response.data[0].url;

    // Download and store in memory
    const imageRes = await fetch(imageUrl);
    const buffer = Buffer.from(await imageRes.arrayBuffer());
    const filename = `ai_${crypto.randomUUID()}.png`;
    saveUpload(filename, buffer, 'image/png');

    res.json({
      success: true,
      file: {
        filename,
        path: `/api/serve-upload?file=${filename}`,
        prompt,
        source: 'dall-e-3',
      },
    });
  } catch (err) {
    console.error('Image generation error:', err.message);
    res.status(500).json({
      error: 'Image generation failed',
      details: err.message,
    });
  }
}

function buildPrompt(name, description, message, style) {
  const styleMap = {
    product: 'Clean product photography on a white/gradient background, professional e-commerce style',
    lifestyle: 'Lifestyle photography showing the product in use, natural lighting, aspirational setting',
    minimal: 'Minimalist flat design, clean shapes, modern aesthetic, solid color background',
    bold: 'Bold vibrant design with dynamic composition, energetic colors, attention-grabbing',
  };

  const styleDesc = styleMap[style] || styleMap.product;

  return `Create a professional advertising image for "${name}". ${description ? `Product: ${description}. ` : ''}${message ? `Theme: ${message}. ` : ''}Style: ${styleDesc}. The image should be suitable for digital advertising. No text or words in the image.`;
}

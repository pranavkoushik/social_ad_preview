const express = require('express');
const OpenAI = require('openai').default;
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post('/', async (req, res) => {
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

    // Download the image and save locally
    const imageRes = await fetch(imageUrl);
    const buffer = Buffer.from(await imageRes.arrayBuffer());
    const filename = `ai_${uuidv4()}.png`;
    const filepath = path.join(__dirname, '..', 'uploads', filename);
    fs.writeFileSync(filepath, buffer);

    res.json({
      success: true,
      file: {
        filename,
        path: `/uploads/${filename}`,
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
});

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

module.exports = router;

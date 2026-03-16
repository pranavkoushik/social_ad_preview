import crypto from 'crypto';
import { getCampaigns, getCampaign, createCampaign, updateCampaign, deleteCampaign } from './_store.js';

export default function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  // Extract ID from query if present (for /api/campaigns?id=xxx)
  const id = req.query.id;

  try {
    if (req.method === 'GET') {
      if (id) {
        const campaign = getCampaign(id);
        if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
        return res.json(campaign);
      }
      return res.json(getCampaigns());
    }

    if (req.method === 'POST') {
      const body = req.body;
      const campaign = createCampaign({
        id: crypto.randomUUID(),
        product_name: body.product_name || '',
        product_description: body.product_description || '',
        pricing: body.pricing || '',
        offers: body.offers || '',
        campaign_message: body.campaign_message || '',
        call_to_action: body.call_to_action || 'Shop Now',
        target_audience: body.target_audience || '',
        brand_color_primary: body.brand_color_primary || '#2563eb',
        brand_color_secondary: body.brand_color_secondary || '#1e40af',
        brand_color_text: body.brand_color_text || '#ffffff',
        font_preference: body.font_preference || 'Inter',
        logo_path: body.logo_path || '',
        platforms: body.platforms || [],
        media_assets: body.media_assets || [],
      });
      return res.status(201).json(campaign);
    }

    if (req.method === 'PUT') {
      if (!id) return res.status(400).json({ error: 'id query param required' });
      const campaign = updateCampaign(id, req.body);
      if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
      return res.json(campaign);
    }

    if (req.method === 'DELETE') {
      if (!id) return res.status(400).json({ error: 'id query param required' });
      const ok = deleteCampaign(id);
      if (!ok) return res.status(404).json({ error: 'Campaign not found' });
      return res.json({ success: true });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

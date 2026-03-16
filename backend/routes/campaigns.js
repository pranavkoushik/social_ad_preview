const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(db.getCampaigns());
});

router.get('/:id', (req, res) => {
  const campaign = db.getCampaign(req.params.id);
  if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
  res.json(campaign);
});

router.post('/', (req, res) => {
  const id = uuidv4();
  const {
    product_name, product_description, pricing, offers,
    campaign_message, call_to_action, target_audience,
    brand_color_primary, brand_color_secondary, brand_color_text,
    font_preference, logo_path, platforms, media_assets
  } = req.body;

  const campaign = db.createCampaign({
    id,
    product_name: product_name || '',
    product_description: product_description || '',
    pricing: pricing || '',
    offers: offers || '',
    campaign_message: campaign_message || '',
    call_to_action: call_to_action || 'Shop Now',
    target_audience: target_audience || '',
    brand_color_primary: brand_color_primary || '#2563eb',
    brand_color_secondary: brand_color_secondary || '#1e40af',
    brand_color_text: brand_color_text || '#ffffff',
    font_preference: font_preference || 'Inter',
    logo_path: logo_path || '',
    platforms: platforms || [],
    media_assets: media_assets || []
  });

  res.status(201).json(campaign);
});

router.put('/:id', (req, res) => {
  const campaign = db.updateCampaign(req.params.id, req.body);
  if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
  res.json(campaign);
});

router.delete('/:id', (req, res) => {
  const ok = db.deleteCampaign(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Campaign not found' });
  res.json({ success: true });
});

module.exports = router;

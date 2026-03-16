import React, { useState } from 'react';
import { uploadFiles, uploadLogo, getImageUrl } from '../api';

const PLATFORMS = [
  { id: 'meta', label: 'Meta Ads', icon: '📘', formats: ['1080×1080', '1200×628', '1080×1920'] },
  { id: 'google', label: 'Google Display', icon: '🔍', formats: ['300×250', '728×90', '160×600'] },
  { id: 'instagram', label: 'Instagram', icon: '📸', formats: ['1080×1080', '1080×1920'] },
  { id: 'facebook', label: 'Facebook', icon: '👤', formats: ['1200×628', '1080×1080'] },
];

const AI_STYLES = [
  { id: 'product', label: 'Product Shot', desc: 'Clean product on white/gradient background' },
  { id: 'lifestyle', label: 'Lifestyle', desc: 'Product in use, natural setting' },
  { id: 'minimal', label: 'Minimal', desc: 'Flat design, clean shapes, modern' },
  { id: 'bold', label: 'Bold & Vibrant', desc: 'Dynamic, energetic, attention-grabbing' },
];

const defaultForm = {
  product_name: '',
  product_description: '',
  pricing: '',
  offers: '',
  campaign_message: '',
  call_to_action: 'Shop Now',
  target_audience: '',
  brand_color_primary: '#2563eb',
  brand_color_secondary: '#1e40af',
  brand_color_text: '#ffffff',
  font_preference: 'Inter',
  platforms: [],
  media_assets: [],
  logo_path: '',
};

export default function CampaignForm({ onGenerate, loading }) {
  const [form, setForm] = useState(defaultForm);
  const [logoPreview, setLogoPreview] = useState(null);
  const [mediaPreview, setMediaPreview] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [aiStyle, setAiStyle] = useState('product');
  const [generatingAI, setGeneratingAI] = useState(false);
  const [aiPreview, setAiPreview] = useState(null);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const togglePlatform = (id) => {
    setForm(f => ({
      ...f,
      platforms: f.platforms.includes(id)
        ? f.platforms.filter(p => p !== id)
        : [...f.platforms, id]
    }));
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const data = await uploadLogo(file);
      set('logo_path', data.file.path);
      setLogoPreview(URL.createObjectURL(file));
    } catch (err) {
      alert('Logo upload failed');
    }
    setUploading(false);
  };

  const handleMediaUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    try {
      const data = await uploadFiles(files);
      set('media_assets', [...form.media_assets, ...data.files.map(f => f.path)]);
      setMediaPreview(prev => [...prev, ...files.map(f => URL.createObjectURL(f))]);
    } catch (err) {
      alert('Media upload failed');
    }
    setUploading(false);
  };

  const handleAIGenerate = async () => {
    if (!form.product_name.trim()) {
      alert('Enter a product name first so AI knows what to generate');
      return;
    }
    setGeneratingAI(true);
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_name: form.product_name,
          product_description: form.product_description,
          campaign_message: form.campaign_message,
          style: aiStyle,
        }),
      });
      if (!res.ok) {
        const text = await res.text();
        let msg = 'Server error';
        try { const j = JSON.parse(text); msg = j.details || j.error || msg; } catch { msg = text || msg; }
        throw new Error(msg);
      }
      const data = await res.json();
      set('media_assets', [...form.media_assets, data.file.path]);
      const imgUrl = getImageUrl(data.file.path);
      setAiPreview(imgUrl);
      setMediaPreview(prev => [...prev, imgUrl]);
    } catch (err) {
      alert('AI image generation failed: ' + err.message);
    }
    setGeneratingAI(false);
  };

  const removeMedia = (idx) => {
    setForm(f => ({ ...f, media_assets: f.media_assets.filter((_, i) => i !== idx) }));
    setMediaPreview(prev => prev.filter((_, i) => i !== idx));
    if (idx === mediaPreview.length - 1 && aiPreview) setAiPreview(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.product_name.trim()) return alert('Product name is required');
    if (form.platforms.length === 0) return alert('Select at least one platform');
    if (form.media_assets.length === 0) return alert('Upload or generate at least one image');
    onGenerate(form);
  };

  return (
    <form className="campaign-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>Create New Campaign</h2>
        <p>Fill in your campaign details and generate ad previews instantly</p>
      </div>

      <div className="form-sections">
        {/* Product Details */}
        <section className="form-section">
          <h3>Product Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Product Name *</label>
              <input type="text" value={form.product_name} onChange={e => set('product_name', e.target.value)} placeholder="e.g. Premium Headphones" />
            </div>
            <div className="form-group">
              <label>Pricing</label>
              <input type="text" value={form.pricing} onChange={e => set('pricing', e.target.value)} placeholder="e.g. $99.99" />
            </div>
            <div className="form-group full-width">
              <label>Product Description</label>
              <textarea value={form.product_description} onChange={e => set('product_description', e.target.value)} placeholder="Brief product description..." rows={3} />
            </div>
            <div className="form-group full-width">
              <label>Offers / Discount</label>
              <input type="text" value={form.offers} onChange={e => set('offers', e.target.value)} placeholder="e.g. 20% OFF - Limited Time!" />
            </div>
          </div>
        </section>

        {/* Campaign Details */}
        <section className="form-section">
          <h3>Campaign Details</h3>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Campaign Message</label>
              <textarea value={form.campaign_message} onChange={e => set('campaign_message', e.target.value)} placeholder="Main message for the ad..." rows={2} />
            </div>
            <div className="form-group">
              <label>Call to Action</label>
              <select value={form.call_to_action} onChange={e => set('call_to_action', e.target.value)}>
                <option>Shop Now</option>
                <option>Learn More</option>
                <option>Sign Up</option>
                <option>Get Started</option>
                <option>Buy Now</option>
                <option>Order Now</option>
                <option>Book Now</option>
                <option>Download</option>
                <option>Subscribe</option>
                <option>Contact Us</option>
              </select>
            </div>
            <div className="form-group">
              <label>Target Audience</label>
              <input type="text" value={form.target_audience} onChange={e => set('target_audience', e.target.value)} placeholder="e.g. 18-35, tech enthusiasts" />
            </div>
          </div>
        </section>

        {/* Brand Guidelines */}
        <section className="form-section">
          <h3>Brand Guidelines</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Primary Color</label>
              <div className="color-input">
                <input type="color" value={form.brand_color_primary} onChange={e => set('brand_color_primary', e.target.value)} />
                <input type="text" value={form.brand_color_primary} onChange={e => set('brand_color_primary', e.target.value)} className="color-text" />
              </div>
            </div>
            <div className="form-group">
              <label>Secondary Color</label>
              <div className="color-input">
                <input type="color" value={form.brand_color_secondary} onChange={e => set('brand_color_secondary', e.target.value)} />
                <input type="text" value={form.brand_color_secondary} onChange={e => set('brand_color_secondary', e.target.value)} className="color-text" />
              </div>
            </div>
            <div className="form-group">
              <label>Text Color</label>
              <div className="color-input">
                <input type="color" value={form.brand_color_text} onChange={e => set('brand_color_text', e.target.value)} />
                <input type="text" value={form.brand_color_text} onChange={e => set('brand_color_text', e.target.value)} className="color-text" />
              </div>
            </div>
            <div className="form-group">
              <label>Font</label>
              <select value={form.font_preference} onChange={e => set('font_preference', e.target.value)}>
                <option value="Inter">Inter</option>
                <option value="Arial">Arial</option>
                <option value="Helvetica">Helvetica</option>
                <option value="Georgia">Georgia</option>
                <option value="Verdana">Verdana</option>
              </select>
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>Brand Logo</label>
            <div className="upload-area">
              {logoPreview ? (
                <div className="logo-preview-wrap">
                  <img src={logoPreview} alt="Logo" className="logo-thumb" />
                  <button type="button" className="btn-remove" onClick={() => { set('logo_path', ''); setLogoPreview(null); }}>Remove</button>
                </div>
              ) : (
                <label className="upload-label">
                  <span>Click to upload logo</span>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} hidden />
                </label>
              )}
            </div>
          </div>
        </section>

        {/* Media Assets */}
        <section className="form-section">
          <h3>Media Assets *</h3>
          <p className="section-desc">Upload your own images or generate one with AI</p>

          <div className="media-options">
            {/* Manual Upload */}
            <div className="upload-area media-upload">
              <label className="upload-label">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                <span>Upload Images (PNG, JPG)</span>
                <input type="file" accept="image/*" multiple onChange={handleMediaUpload} hidden />
              </label>
            </div>

            <div className="media-divider">
              <span>OR</span>
            </div>

            {/* AI Image Generation */}
            <div className="ai-generate-section">
              <div className="ai-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
                <span>Generate with AI (DALL-E 3)</span>
              </div>
              <div className="ai-style-grid">
                {AI_STYLES.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    className={`ai-style-btn ${aiStyle === s.id ? 'selected' : ''}`}
                    onClick={() => setAiStyle(s.id)}
                  >
                    <span className="ai-style-label">{s.label}</span>
                    <span className="ai-style-desc">{s.desc}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn-ai-generate"
                onClick={handleAIGenerate}
                disabled={generatingAI || !form.product_name.trim()}
              >
                {generatingAI ? (
                  <>
                    <span className="spinner"></span>
                    Generating with AI... (10-20s)
                  </>
                ) : (
                  'Generate Image with AI'
                )}
              </button>
            </div>
          </div>

          {/* Media previews */}
          {mediaPreview.length > 0 && (
            <div className="media-preview-section">
              <label>Uploaded / Generated Images</label>
              <div className="media-grid">
                {mediaPreview.map((src, i) => (
                  <div key={i} className="media-thumb-wrap">
                    <img src={src} alt={`Media ${i + 1}`} className="media-thumb" />
                    <button type="button" className="btn-remove-small" onClick={() => removeMedia(i)}>×</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Platform Selection */}
        <section className="form-section">
          <h3>Select Platforms *</h3>
          <div className="platform-grid">
            {PLATFORMS.map(p => (
              <button
                key={p.id}
                type="button"
                className={`platform-card ${form.platforms.includes(p.id) ? 'selected' : ''}`}
                onClick={() => togglePlatform(p.id)}
              >
                <span className="platform-icon">{p.icon}</span>
                <span className="platform-name">{p.label}</span>
                <span className="platform-formats">{p.formats.join(', ')}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-generate" disabled={loading || uploading || generatingAI}>
          {loading ? 'Generating Previews...' : 'Generate Ad Previews'}
        </button>
      </div>
    </form>
  );
}

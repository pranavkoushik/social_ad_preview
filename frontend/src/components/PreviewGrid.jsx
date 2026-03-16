import React, { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import AdTemplate from './templates/AdTemplate';

const FORMAT_MAP = {
  meta: [
    { name: 'Meta Square', width: 1080, height: 1080, label: '1080×1080' },
    { name: 'Meta Landscape', width: 1200, height: 628, label: '1200×628' },
    { name: 'Meta Story', width: 1080, height: 1920, label: '1080×1920' },
  ],
  google: [
    { name: 'Google Medium Rect', width: 300, height: 250, label: '300×250' },
    { name: 'Google Leaderboard', width: 728, height: 90, label: '728×90' },
    { name: 'Google Skyscraper', width: 160, height: 600, label: '160×600' },
  ],
  instagram: [
    { name: 'Instagram Square', width: 1080, height: 1080, label: '1080×1080' },
    { name: 'Instagram Story', width: 1080, height: 1920, label: '1080×1920' },
  ],
  facebook: [
    { name: 'Facebook Landscape', width: 1200, height: 628, label: '1200×628' },
    { name: 'Facebook Square', width: 1080, height: 1080, label: '1080×1080' },
  ],
};

function getFormats(platforms) {
  const seen = new Set();
  const formats = [];
  (platforms || []).forEach(p => {
    (FORMAT_MAP[p] || []).forEach(f => {
      const key = `${f.width}x${f.height}`;
      if (!seen.has(key)) {
        seen.add(key);
        formats.push(f);
      }
    });
  });
  return formats;
}

function PreviewCard({ campaign, format }) {
  const ref = useRef(null);
  const fullRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  // Scale to fit preview card (max 320px wide)
  const maxPreviewWidth = 320;
  const scale = Math.min(maxPreviewWidth / format.width, 1);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // Render at full size for download
      const el = fullRef.current;
      if (!el) return;
      const dataUrl = await toPng(el, { width: format.width, height: format.height, pixelRatio: 1 });
      const link = document.createElement('a');
      link.download = `${campaign.product_name.replace(/\s+/g, '_')}_${format.label}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Download failed:', err);
      alert('Failed to download preview');
    }
    setDownloading(false);
  };

  return (
    <div className="preview-card">
      <div className="preview-card-header">
        <h4>{format.name}</h4>
        <span className="format-badge">{format.label}</span>
      </div>
      <div className="preview-card-body" ref={ref}>
        <AdTemplate campaign={campaign} format={format} scale={scale} />
      </div>
      {/* Hidden full-size render for download */}
      <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
        <div ref={fullRef}>
          <AdTemplate campaign={campaign} format={format} scale={1} />
        </div>
      </div>
      <div className="preview-card-actions">
        <button className="btn-download" onClick={handleDownload} disabled={downloading}>
          {downloading ? 'Downloading...' : 'Download PNG'}
        </button>
      </div>
    </div>
  );
}

export default function PreviewGrid({ campaign, onBack }) {
  const formats = getFormats(campaign.platforms);
  const [downloadingAll, setDownloadingAll] = useState(false);

  const handleDownloadAll = async () => {
    setDownloadingAll(true);
    // Download each by clicking all download buttons with a small delay
    const cards = document.querySelectorAll('.btn-download');
    for (const btn of cards) {
      btn.click();
      await new Promise(r => setTimeout(r, 500));
    }
    setDownloadingAll(false);
  };

  return (
    <div className="preview-grid-container">
      <div className="preview-grid-header">
        <div>
          <button className="btn-back" onClick={onBack}>← Back</button>
          <h2>Ad Previews — {campaign.product_name}</h2>
          <p>{formats.length} formats generated for {campaign.platforms.join(', ')}</p>
        </div>
        <button className="btn-download-all" onClick={handleDownloadAll} disabled={downloadingAll}>
          {downloadingAll ? 'Downloading...' : 'Download All'}
        </button>
      </div>
      <div className="preview-grid">
        {formats.map(f => (
          <PreviewCard key={`${f.width}x${f.height}`} campaign={campaign} format={f} />
        ))}
      </div>
    </div>
  );
}

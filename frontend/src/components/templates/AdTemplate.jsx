import React from 'react';
import { getImageUrl } from '../../api';

// Renders a single ad creative at the given dimensions
export default function AdTemplate({ campaign, format, scale = 1 }) {
  const { width, height } = format;
  const c = campaign;
  const imgSrc = c.media_assets?.[0] ? getImageUrl(c.media_assets[0]) : null;
  const logoSrc = c.logo_path ? getImageUrl(c.logo_path) : null;
  const ratio = width / height;

  const base = {
    width: width * scale,
    height: height * scale,
    fontFamily: c.font_preference || 'Inter, sans-serif',
    overflow: 'hidden',
    position: 'relative',
    background: `linear-gradient(135deg, ${c.brand_color_primary}, ${c.brand_color_secondary})`,
    color: c.brand_color_text || '#fff',
    boxSizing: 'border-box',
  };

  const fontSize = (px) => px * scale;

  // Square format (1080x1080) - Meta/Instagram/Facebook
  if (width === 1080 && height === 1080) {
    return (
      <div style={base} className="ad-template">
        {imgSrc && (
          <div style={{ width: '100%', height: '60%', overflow: 'hidden' }}>
            <img src={imgSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <div style={{ padding: `${fontSize(30)}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center', height: imgSrc ? '40%' : '100%', gap: fontSize(10) }}>
          {logoSrc && <img src={logoSrc} alt="logo" style={{ height: fontSize(40), width: 'auto', objectFit: 'contain', alignSelf: 'flex-start' }} />}
          {c.offers && (
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: `${fontSize(8)}px ${fontSize(16)}px`, borderRadius: fontSize(20), fontSize: fontSize(28), fontWeight: 700, alignSelf: 'flex-start' }}>
              {c.offers}
            </div>
          )}
          <div style={{ fontSize: fontSize(42), fontWeight: 800, lineHeight: 1.1 }}>
            {c.product_name}
          </div>
          {c.campaign_message && (
            <div style={{ fontSize: fontSize(24), opacity: 0.9, lineHeight: 1.3 }}>
              {c.campaign_message}
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: fontSize(20), marginTop: fontSize(10) }}>
            {c.pricing && (
              <span style={{ fontSize: fontSize(36), fontWeight: 700 }}>{c.pricing}</span>
            )}
            <button style={{
              background: c.brand_color_text, color: c.brand_color_primary,
              border: 'none', padding: `${fontSize(12)}px ${fontSize(30)}px`,
              borderRadius: fontSize(8), fontSize: fontSize(22), fontWeight: 700, cursor: 'pointer'
            }}>
              {c.call_to_action}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Landscape (1200x628) - Meta/Facebook
  if (width === 1200 && height === 628) {
    return (
      <div style={{ ...base, display: 'flex' }} className="ad-template">
        {imgSrc && (
          <div style={{ width: '50%', height: '100%', overflow: 'hidden' }}>
            <img src={imgSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <div style={{ width: imgSrc ? '50%' : '100%', padding: fontSize(30), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: fontSize(10) }}>
          {logoSrc && <img src={logoSrc} alt="logo" style={{ height: fontSize(35), width: 'auto', objectFit: 'contain', alignSelf: 'flex-start' }} />}
          {c.offers && (
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: `${fontSize(6)}px ${fontSize(14)}px`, borderRadius: fontSize(16), fontSize: fontSize(18), fontWeight: 700, alignSelf: 'flex-start' }}>
              {c.offers}
            </div>
          )}
          <div style={{ fontSize: fontSize(34), fontWeight: 800, lineHeight: 1.1 }}>{c.product_name}</div>
          {c.campaign_message && (
            <div style={{ fontSize: fontSize(18), opacity: 0.9, lineHeight: 1.3 }}>{c.campaign_message}</div>
          )}
          {c.pricing && <div style={{ fontSize: fontSize(28), fontWeight: 700 }}>{c.pricing}</div>}
          <button style={{
            background: c.brand_color_text, color: c.brand_color_primary,
            border: 'none', padding: `${fontSize(10)}px ${fontSize(24)}px`,
            borderRadius: fontSize(6), fontSize: fontSize(18), fontWeight: 700,
            cursor: 'pointer', alignSelf: 'flex-start', marginTop: fontSize(8)
          }}>
            {c.call_to_action}
          </button>
        </div>
      </div>
    );
  }

  // Story (1080x1920) - Meta/Instagram
  if (width === 1080 && height === 1920) {
    return (
      <div style={{ ...base, display: 'flex', flexDirection: 'column' }} className="ad-template">
        {imgSrc && (
          <div style={{ width: '100%', height: '55%', overflow: 'hidden' }}>
            <img src={imgSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <div style={{ flex: 1, padding: fontSize(40), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: fontSize(16) }}>
          {logoSrc && <img src={logoSrc} alt="logo" style={{ height: fontSize(50), width: 'auto', objectFit: 'contain', alignSelf: 'flex-start' }} />}
          {c.offers && (
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: `${fontSize(10)}px ${fontSize(20)}px`, borderRadius: fontSize(24), fontSize: fontSize(32), fontWeight: 700, alignSelf: 'flex-start' }}>
              {c.offers}
            </div>
          )}
          <div style={{ fontSize: fontSize(52), fontWeight: 800, lineHeight: 1.1 }}>{c.product_name}</div>
          {c.campaign_message && (
            <div style={{ fontSize: fontSize(28), opacity: 0.9, lineHeight: 1.3 }}>{c.campaign_message}</div>
          )}
          {c.pricing && <div style={{ fontSize: fontSize(44), fontWeight: 700 }}>{c.pricing}</div>}
          <button style={{
            background: c.brand_color_text, color: c.brand_color_primary,
            border: 'none', padding: `${fontSize(16)}px ${fontSize(40)}px`,
            borderRadius: fontSize(12), fontSize: fontSize(28), fontWeight: 700,
            cursor: 'pointer', alignSelf: 'center', marginTop: fontSize(16)
          }}>
            {c.call_to_action}
          </button>
        </div>
      </div>
    );
  }

  // Medium Rectangle (300x250) - Google Display
  if (width === 300 && height === 250) {
    return (
      <div style={{ ...base, display: 'flex', flexDirection: 'column' }} className="ad-template">
        {imgSrc && (
          <div style={{ width: '100%', height: '50%', overflow: 'hidden' }}>
            <img src={imgSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <div style={{ flex: 1, padding: fontSize(12), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: fontSize(4) }}>
          {logoSrc && <img src={logoSrc} alt="logo" style={{ height: fontSize(20), width: 'auto', objectFit: 'contain', alignSelf: 'flex-start' }} />}
          <div style={{ fontSize: fontSize(16), fontWeight: 800, lineHeight: 1.1 }}>{c.product_name}</div>
          {c.offers && <div style={{ fontSize: fontSize(11), fontWeight: 600, opacity: 0.9 }}>{c.offers}</div>}
          <div style={{ display: 'flex', alignItems: 'center', gap: fontSize(8), marginTop: fontSize(4) }}>
            {c.pricing && <span style={{ fontSize: fontSize(14), fontWeight: 700 }}>{c.pricing}</span>}
            <button style={{
              background: c.brand_color_text, color: c.brand_color_primary,
              border: 'none', padding: `${fontSize(4)}px ${fontSize(12)}px`,
              borderRadius: fontSize(4), fontSize: fontSize(10), fontWeight: 700, cursor: 'pointer'
            }}>
              {c.call_to_action}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Leaderboard (728x90) - Google Display
  if (width === 728 && height === 90) {
    return (
      <div style={{ ...base, display: 'flex', alignItems: 'center', padding: `0 ${fontSize(16)}px` }} className="ad-template">
        {logoSrc && <img src={logoSrc} alt="logo" style={{ height: fontSize(36), width: 'auto', objectFit: 'contain', marginRight: fontSize(12) }} />}
        {imgSrc && (
          <div style={{ width: fontSize(80), height: '100%', overflow: 'hidden', flexShrink: 0 }}>
            <img src={imgSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <div style={{ flex: 1, padding: `0 ${fontSize(14)}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: fontSize(2) }}>
          <div style={{ fontSize: fontSize(16), fontWeight: 800, lineHeight: 1.1 }}>{c.product_name}</div>
          <div style={{ fontSize: fontSize(11), opacity: 0.9 }}>{c.offers || c.campaign_message || c.product_description}</div>
        </div>
        {c.pricing && <span style={{ fontSize: fontSize(18), fontWeight: 700, marginRight: fontSize(12) }}>{c.pricing}</span>}
        <button style={{
          background: c.brand_color_text, color: c.brand_color_primary,
          border: 'none', padding: `${fontSize(8)}px ${fontSize(18)}px`,
          borderRadius: fontSize(4), fontSize: fontSize(12), fontWeight: 700, cursor: 'pointer',
          whiteSpace: 'nowrap', flexShrink: 0
        }}>
          {c.call_to_action}
        </button>
      </div>
    );
  }

  // Skyscraper (160x600) - Google Display
  if (width === 160 && height === 600) {
    return (
      <div style={{ ...base, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: fontSize(12), textAlign: 'center' }} className="ad-template">
        {logoSrc && <img src={logoSrc} alt="logo" style={{ height: fontSize(30), width: 'auto', objectFit: 'contain', marginBottom: fontSize(8) }} />}
        {imgSrc && (
          <div style={{ width: '100%', height: '35%', overflow: 'hidden', borderRadius: fontSize(6) }}>
            <img src={imgSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: fontSize(8), padding: `${fontSize(8)}px 0` }}>
          <div style={{ fontSize: fontSize(16), fontWeight: 800, lineHeight: 1.2 }}>{c.product_name}</div>
          {c.offers && <div style={{ fontSize: fontSize(11), fontWeight: 600, background: 'rgba(255,255,255,0.2)', padding: `${fontSize(4)}px ${fontSize(8)}px`, borderRadius: fontSize(10) }}>{c.offers}</div>}
          {c.campaign_message && <div style={{ fontSize: fontSize(10), opacity: 0.85, lineHeight: 1.3 }}>{c.campaign_message}</div>}
          {c.pricing && <div style={{ fontSize: fontSize(20), fontWeight: 700 }}>{c.pricing}</div>}
        </div>
        <button style={{
          background: c.brand_color_text, color: c.brand_color_primary,
          border: 'none', padding: `${fontSize(8)}px ${fontSize(16)}px`,
          borderRadius: fontSize(4), fontSize: fontSize(12), fontWeight: 700,
          cursor: 'pointer', width: '90%'
        }}>
          {c.call_to_action}
        </button>
      </div>
    );
  }

  // Fallback for any unmatched format
  return (
    <div style={{ ...base, display: 'flex', flexDirection: ratio > 1.5 ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', padding: fontSize(16), textAlign: 'center' }} className="ad-template">
      {imgSrc && <img src={imgSrc} alt="" style={{ maxWidth: '40%', maxHeight: '40%', objectFit: 'contain', borderRadius: fontSize(6) }} />}
      <div style={{ padding: fontSize(12) }}>
        <div style={{ fontSize: fontSize(Math.min(width, height) * 0.06), fontWeight: 800 }}>{c.product_name}</div>
        {c.pricing && <div style={{ fontSize: fontSize(Math.min(width, height) * 0.05), fontWeight: 700, marginTop: fontSize(4) }}>{c.pricing}</div>}
        <button style={{
          background: c.brand_color_text, color: c.brand_color_primary,
          border: 'none', padding: `${fontSize(6)}px ${fontSize(14)}px`,
          borderRadius: fontSize(4), fontSize: fontSize(Math.min(width, height) * 0.04), fontWeight: 700,
          cursor: 'pointer', marginTop: fontSize(8)
        }}>
          {c.call_to_action}
        </button>
      </div>
    </div>
  );
}

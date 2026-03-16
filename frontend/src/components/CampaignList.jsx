import React, { useEffect, useState } from 'react';

export default function CampaignList({ onSelect }) {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/campaigns')
      .then(r => r.json())
      .then(setCampaigns)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!confirm('Delete this campaign?')) return;
    await fetch(`/api/campaigns?id=${id}`, { method: 'DELETE' });
    setCampaigns(c => c.filter(x => x.id !== id));
  };

  if (loading) return <div className="loading">Loading campaigns...</div>;

  if (campaigns.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>No campaigns yet</h3>
        <p>Create your first campaign to get started</p>
      </div>
    );
  }

  return (
    <div className="campaign-list">
      <h2>Campaign History</h2>
      <div className="campaign-cards">
        {campaigns.map(c => (
          <div key={c.id} className="campaign-card" onClick={() => onSelect(c)}>
            <div className="campaign-card-header">
              <h3>{c.product_name}</h3>
              <button className="btn-delete" onClick={(e) => handleDelete(c.id, e)}>Delete</button>
            </div>
            <p className="campaign-desc">{c.product_description || 'No description'}</p>
            <div className="campaign-meta">
              <span className="campaign-price">{c.pricing || 'No price'}</span>
              <span className="campaign-platforms">
                {(c.platforms || []).join(', ')}
              </span>
            </div>
            <div className="campaign-date">
              {new Date(c.created_at).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

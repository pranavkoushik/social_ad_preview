import React, { useState, useCallback } from 'react';
import CampaignForm from './components/CampaignForm';
import PreviewGrid from './components/PreviewGrid';
import CampaignList from './components/CampaignList';

const API = '/api';

export default function App() {
  const [view, setView] = useState('create'); // 'create' | 'previews' | 'history'
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = useCallback(async (formData) => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/campaigns`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setCampaign(data);
      setView('previews');
    } catch (err) {
      alert('Failed to create campaign: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLoadCampaign = useCallback((c) => {
    setCampaign(c);
    setView('previews');
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section" onClick={() => { setView('create'); setCampaign(null); }}>
            <div className="logo-icon">AD</div>
            <h1>Ad Preview Generator</h1>
          </div>
          <nav className="nav-tabs">
            <button
              className={`nav-tab ${view === 'create' ? 'active' : ''}`}
              onClick={() => setView('create')}
            >
              Create Campaign
            </button>
            <button
              className={`nav-tab ${view === 'previews' ? 'active' : ''}`}
              onClick={() => campaign && setView('previews')}
              disabled={!campaign}
            >
              Previews
            </button>
            <button
              className={`nav-tab ${view === 'history' ? 'active' : ''}`}
              onClick={() => setView('history')}
            >
              History
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {view === 'create' && (
          <CampaignForm onGenerate={handleGenerate} loading={loading} />
        )}
        {view === 'previews' && campaign && (
          <PreviewGrid campaign={campaign} onBack={() => setView('create')} />
        )}
        {view === 'history' && (
          <CampaignList onSelect={handleLoadCampaign} />
        )}
      </main>
    </div>
  );
}

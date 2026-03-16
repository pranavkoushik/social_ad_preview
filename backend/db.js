const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'data.json');

function load() {
  if (!fs.existsSync(DB_PATH)) {
    return { campaigns: [] };
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function save(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

module.exports = {
  getCampaigns() {
    return load().campaigns;
  },

  getCampaign(id) {
    return load().campaigns.find(c => c.id === id) || null;
  },

  createCampaign(campaign) {
    const data = load();
    campaign.created_at = new Date().toISOString();
    campaign.updated_at = new Date().toISOString();
    data.campaigns.push(campaign);
    save(data);
    return campaign;
  },

  updateCampaign(id, fields) {
    const data = load();
    const idx = data.campaigns.findIndex(c => c.id === id);
    if (idx === -1) return null;
    data.campaigns[idx] = { ...data.campaigns[idx], ...fields, updated_at: new Date().toISOString() };
    save(data);
    return data.campaigns[idx];
  },

  deleteCampaign(id) {
    const data = load();
    const idx = data.campaigns.findIndex(c => c.id === id);
    if (idx === -1) return false;
    data.campaigns.splice(idx, 1);
    save(data);
    return true;
  }
};

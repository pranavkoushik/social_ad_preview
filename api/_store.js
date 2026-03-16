// In-memory store for Vercel serverless (persists within warm function instances)
// For production, replace with a real database (Vercel KV, Supabase, etc.)

const campaigns = new Map();

export function getCampaigns() {
  return Array.from(campaigns.values()).sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
}

export function getCampaign(id) {
  return campaigns.get(id) || null;
}

export function createCampaign(campaign) {
  campaign.created_at = new Date().toISOString();
  campaign.updated_at = new Date().toISOString();
  campaigns.set(campaign.id, campaign);
  return campaign;
}

export function updateCampaign(id, fields) {
  const existing = campaigns.get(id);
  if (!existing) return null;
  const updated = { ...existing, ...fields, updated_at: new Date().toISOString() };
  campaigns.set(id, updated);
  return updated;
}

export function deleteCampaign(id) {
  return campaigns.delete(id);
}

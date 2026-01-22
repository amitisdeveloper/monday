const STORAGE_KEY = 'master_sites_v1';

export function getAllSites() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading sites:', error);
    return [];
  }
}

export function getSiteById(id) {
  const sites = getAllSites();
  return sites.find(s => s.id === id) || null;
}

export function createSite(data) {
  const sites = getAllSites();
  const newSite = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  sites.push(newSite);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sites));
  return newSite;
}

export function updateSite(id, data) {
  const sites = getAllSites();
  const index = sites.findIndex(s => s.id === id);
  if (index !== -1) {
    sites[index] = { ...sites[index], ...data, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sites));
    return sites[index];
  }
  return null;
}

export function deleteSite(id) {
  const sites = getAllSites();
  const filtered = sites.filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered.length < sites.length;
}
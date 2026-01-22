const STORAGE_KEY = 'master_oems_v1';

export function getAllOEMs() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading OEMs:', error);
    return [];
  }
}

export function getOEMById(id) {
  const oems = getAllOEMs();
  return oems.find(oem => oem.id === id) || null;
}

export function createOEM(data) {
  const oems = getAllOEMs();
  const newOEM = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  oems.push(newOEM);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(oems));
  return newOEM;
}

export function updateOEM(id, data) {
  const oems = getAllOEMs();
  const index = oems.findIndex(oem => oem.id === id);
  if (index !== -1) {
    oems[index] = { ...oems[index], ...data, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(oems));
    return oems[index];
  }
  return null;
}

export function deleteOEM(id) {
  const oems = getAllOEMs();
  const filtered = oems.filter(oem => oem.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered.length < oems.length;
}
const STORAGE_KEY = 'master_primary_systems_v1';

export function getAllPrimarySystems() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading primary systems:', error);
    return [];
  }
}

export function getPrimarySystemById(id) {
  const systems = getAllPrimarySystems();
  return systems.find(sys => sys.id === id) || null;
}

export function createPrimarySystem(data) {
  const systems = getAllPrimarySystems();
  const newSystem = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  systems.push(newSystem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(systems));
  return newSystem;
}

export function updatePrimarySystem(id, data) {
  const systems = getAllPrimarySystems();
  const index = systems.findIndex(sys => sys.id === id);
  if (index !== -1) {
    systems[index] = { ...systems[index], ...data, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(systems));
    return systems[index];
  }
  return null;
}

export function deletePrimarySystem(id) {
  const systems = getAllPrimarySystems();
  const filtered = systems.filter(sys => sys.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered.length < systems.length;
}
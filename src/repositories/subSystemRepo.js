const STORAGE_KEY = 'master_sub_systems_v1';

export function getAllSubSystems() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading sub systems:', error);
    return [];
  }
}

export function getSubSystemById(id) {
  const systems = getAllSubSystems();
  return systems.find(sys => sys.id === id) || null;
}

export function createSubSystem(data) {
  const systems = getAllSubSystems();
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

export function updateSubSystem(id, data) {
  const systems = getAllSubSystems();
  const index = systems.findIndex(sys => sys.id === id);
  if (index !== -1) {
    systems[index] = { ...systems[index], ...data, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(systems));
    return systems[index];
  }
  return null;
}

export function deleteSubSystem(id) {
  const systems = getAllSubSystems();
  const filtered = systems.filter(sys => sys.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered.length < systems.length;
}
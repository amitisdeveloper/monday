const STORAGE_KEY = 'master_faults_v1';

export function getAllFaults() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading faults:', error);
    return [];
  }
}

export function getFaultById(id) {
  const faults = getAllFaults();
  return faults.find(f => f.id === id) || null;
}

export function createFault(data) {
  const faults = getAllFaults();
  const newFault = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  faults.push(newFault);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(faults));
  return newFault;
}

export function updateFault(id, data) {
  const faults = getAllFaults();
  const index = faults.findIndex(f => f.id === id);
  if (index !== -1) {
    faults[index] = { ...faults[index], ...data, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(faults));
    return faults[index];
  }
  return null;
}

export function deleteFault(id) {
  const faults = getAllFaults();
  const filtered = faults.filter(f => f.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered.length < faults.length;
}
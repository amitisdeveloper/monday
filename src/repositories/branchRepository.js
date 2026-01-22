const STORAGE_KEY = 'master_branches_v1';

export function getAllBranches() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading branches:', error);
    return [];
  }
}

export function createBranch(data) {
  const branches = getAllBranches();
  const newBranch = {
    id: `branch_${Date.now()}`,
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  branches.push(newBranch);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(branches));
  return newBranch;
}

export function updateBranch(id, data) {
  const branches = getAllBranches();
  const index = branches.findIndex(b => b.id === id);
  if (index !== -1) {
    branches[index] = { ...branches[index], ...data, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(branches));
    return branches[index];
  }
  return null;
}

export function deleteBranch(id) {
  const branches = getAllBranches();
  const filtered = branches.filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered.length < branches.length;
}
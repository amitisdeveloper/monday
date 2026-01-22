const STORAGE_KEY = 'master_roles_v1';

export function getAllRoles() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading roles:', error);
    return [];
  }
}

export function createRole(data) {
  const roles = getAllRoles();
  const newRole = {
    id: `role_${Date.now()}`,
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  roles.push(newRole);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(roles));
  return newRole;
}

export function updateRole(id, data) {
  const roles = getAllRoles();
  const index = roles.findIndex(r => r.id === id);
  if (index !== -1) {
    roles[index] = { ...roles[index], ...data, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(roles));
    return roles[index];
  }
  return null;
}

export function deleteRole(id) {
  const roles = getAllRoles();
  const filtered = roles.filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered.length < roles.length;
}
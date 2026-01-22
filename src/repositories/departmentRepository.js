const STORAGE_KEY = 'master_departments_v1';

export function getAllDepartments() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading departments:', error);
    return [];
  }
}

export function createDepartment(data) {
  const departments = getAllDepartments();
  const newDepartment = {
    id: `dept_${Date.now()}`,
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  departments.push(newDepartment);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(departments));
  return newDepartment;
}

export function updateDepartment(id, data) {
  const departments = getAllDepartments();
  const index = departments.findIndex(d => d.id === id);
  if (index !== -1) {
    departments[index] = { ...departments[index], ...data, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(departments));
    return departments[index];
  }
  return null;
}

export function deleteDepartment(id) {
  const departments = getAllDepartments();
  const filtered = departments.filter(d => d.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered.length < departments.length;
}
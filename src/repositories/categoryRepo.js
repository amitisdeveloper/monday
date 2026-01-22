const STORAGE_KEY = 'master_categories_v1';

export function getAllCategories() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading categories:', error);
    return [];
  }
}

export function getCategoryById(id) {
  const categories = getAllCategories();
  return categories.find(cat => cat.id === id) || null;
}

export function createCategory(data) {
  const categories = getAllCategories();
  const newCategory = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  categories.push(newCategory);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  return newCategory;
}

export function updateCategory(id, data) {
  const categories = getAllCategories();
  const index = categories.findIndex(cat => cat.id === id);
  if (index !== -1) {
    categories[index] = { ...categories[index], ...data, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
    return categories[index];
  }
  return null;
}

export function deleteCategory(id) {
  const categories = getAllCategories();
  const filtered = categories.filter(cat => cat.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered.length < categories.length;
}
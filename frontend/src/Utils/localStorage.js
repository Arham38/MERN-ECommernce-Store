const getFavoritesKey = (userId) => (userId ? `favorites_${userId}` : null);

// Add a product to localStorage for the signed-in user
export const addFavoriteToLocalStorage = (product, userId) => {
  const key = getFavoritesKey(userId);
  if (!key) return;
  const favorites = getFavoritesFromLocalStorage(userId);
  if (!favorites.some((p) => p._id === product._id)) {
    favorites.push(product);
    localStorage.setItem(key, JSON.stringify(favorites));
  }
};

// Remove product from localStorage for the signed-in user
export const removeFavoriteFromLocalStorage = (productId, userId) => {
  const key = getFavoritesKey(userId);
  if (!key) return;
  const favorites = getFavoritesFromLocalStorage(userId);
  const updateFavorites = favorites.filter(
    (product) => product._id !== productId
  );

  localStorage.setItem(key, JSON.stringify(updateFavorites));
};

// Retrieve favorites from localStorage for the signed-in user
export const getFavoritesFromLocalStorage = (userId) => {
  const key = getFavoritesKey(userId);
  if (!key) return [];
  const favoritesJSON = localStorage.getItem(key);
  return favoritesJSON ? JSON.parse(favoritesJSON) : [];
};

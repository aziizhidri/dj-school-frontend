const TOKEN_KEY = "token";
const USER_KEY = "user";

/**
 * Save token
 */
export const setToken = (token) => {
  if (!token) return;
  localStorage.setItem(TOKEN_KEY, token);
};

/**
 * Get token
 */
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

/**
 * Remove token
 */
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

/**
 * Save user
 */
export const setUser = (user) => {
  if (!user) return;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

/**
 * Get user safely
 */
export const getUser = () => {
  try {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null; // prevents crash if corrupted
  }
};

/**
 * Remove user
 */
export const removeUser = () => {
  localStorage.removeItem(USER_KEY);
};

/**
 * Full logout (single source of truth)
 */
export const logout = () => {
  removeToken();
  removeUser();

  // optional global sync
  window.dispatchEvent(new Event("userLoggedOut"));
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  return !!getToken();
};
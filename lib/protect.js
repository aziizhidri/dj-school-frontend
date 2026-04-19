import { getToken, getUser } from "./auth";

/**
 * Protect route (basic auth)
 * Redirects to login if no token
 */
export const protectRoute = (router) => {
  const token = getToken();

  if (!token) {
    router.replace("/login");
    return false;
  }

  return true;
};

/**
 * Protect route with role-based access
 */
export const protectRouteWithRole = (router, allowedRoles = []) => {
  const token = getToken();
  const user = getUser();

  if (!token) {
    router.replace("/login");
    return false;
  }

  if (allowedRoles.length && !allowedRoles.includes(user?.role)) {
    router.replace("/dashboard");
    return false;
  }

  return true;
};
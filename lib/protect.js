import { getToken } from "./auth";

export function protectRoute(router) {
  const token = getToken();

  if (!token) {
    router.replace("/login");
  }
}
const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

import { getToken, logout } from "./auth";

/**
 * Core API wrapper
 * - Handles auth
 * - Normalizes errors
 * - Adds timeout
 * - Supports JSON & empty responses
 */
export async function api(endpoint, options = {}) {
  const token = getToken();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000); // 10s timeout

  const config = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(options.headers || {}),
    },
    signal: controller.signal,
  };

  if (options.body) {
    config.body = JSON.stringify(options.body);
  }

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, config);

    clearTimeout(timeout);

    // Handle unauthorized globally
    if (res.status === 401) {
      logout();
      window.location.href = "/login";
      return;
    }

    // Try parsing response safely
    let data = null;
    try {
      data = await res.json();
    } catch {
      data = null;
    }

    if (!res.ok) {
      throw {
        message: data?.message || "Something went wrong",
        status: res.status,
        data,
      };
    }

    return data;
  } catch (err) {
    clearTimeout(timeout);

    // Handle timeout specifically
    if (err.name === "AbortError") {
      throw {
        message: "Request timed out",
        status: 408,
      };
    }

    // Normalize unknown errors
    throw {
      message: err.message || "Network error",
      status: err.status || 500,
      data: err.data || null,
    };
  }
}
"use client";

import { useEffect, useState, useCallback } from "react";
import {
  fetchNotifications,
  getUnreadCount,
} from "../lib/notifications";

/**
 * Global notifications hook
 * - Single source of truth
 * - Syncs across app (Navbar, Dashboard, Notifications page)
 */
export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  /**
   * Load notifications
   */
  const load = useCallback(async () => {
    try {
      const data = await fetchNotifications();

      setNotifications(data);
      setUnreadCount(getUnreadCount(data));
    } catch {
      setNotifications([]);
      setUnreadCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Initial load
   */
  useEffect(() => {
    load();
  }, [load]);

  /**
   * Global sync system
   * (triggered after markAsRead or new notification)
   */
  useEffect(() => {
    const handler = () => load();

    window.addEventListener("notificationsUpdated", handler);

    return () => {
      window.removeEventListener("notificationsUpdated", handler);
    };
  }, [load]);

  return {
    notifications,
    unreadCount,
    loading,
    refresh: load,
  };
};
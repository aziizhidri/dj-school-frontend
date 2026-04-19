"use client";

import { useEffect, useState, useCallback } from "react";
import Navbar from "../../components/Navbar";
import { protectRoute } from "../../lib/protect";
import { useRouter } from "next/navigation";

import {
  fetchNotifications,
  markAsRead,
  getUnreadCount,
} from "../../lib/notifications";

export default function NotificationsPage() {
  const router = useRouter();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bulkLoading, setBulkLoading] = useState(false);

  /**
   * Protect route
   */
  useEffect(() => {
    protectRoute(router);
  }, [router]);

  /**
   * Load notifications
   */
  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchNotifications();
      setNotifications(data);
    } catch {
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  /**
   * Sync system
   */
  useEffect(() => {
    const handler = () => loadNotifications();

    window.addEventListener("notificationsUpdated", handler);

    return () => {
      window.removeEventListener("notificationsUpdated", handler);
    };
  }, [loadNotifications]);

  /**
   * Single mark as read (unchanged logic)
   */
  const handleMarkAsRead = async (id) => {
    const previous = notifications;

    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, is_read: true } : n
      )
    );

    try {
      await markAsRead(id);
    } catch {
      setNotifications(previous);
    }
  };

  /**
   * ✅ Mark ALL as read (bulk action)
   */
  const handleMarkAllAsRead = async () => {
    const unread = notifications.filter((n) => !n.is_read);
    if (unread.length === 0) return;

    const previous = notifications;
    setBulkLoading(true);

    // optimistic update
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, is_read: true }))
    );

    try {
      await Promise.all(unread.map((n) => markAsRead(n.id)));
    } catch {
      // rollback if anything fails
      setNotifications(previous);
    } finally {
      setBulkLoading(false);
    }
  };

  const unreadCount = getUnreadCount(notifications);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="mx-auto max-w-3xl px-4 py-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Notifications</h1>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              disabled={bulkLoading}
              className="text-xs text-zinc-400 hover:text-white transition disabled:opacity-50"
            >
              {bulkLoading ? "Marking..." : "Mark all as read"}
            </button>
          )}
        </div>

        {/* Loading */}
        {loading ? (
          <p className="text-zinc-400">Loading...</p>
        ) : notifications.length === 0 ? (
          <p className="text-zinc-500">
            You have no notifications yet.
          </p>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-xl border transition ${
                  n.is_read
                    ? "border-zinc-800 bg-zinc-950"
                    : "border-red-500 bg-red-950/20"
                }`}
              >
                <div className="flex justify-between items-start gap-4">
                  <p className="text-sm">{n.message}</p>

                  {!n.is_read && (
                    <button
                      onClick={() => handleMarkAsRead(n.id)}
                      className="text-xs text-red-400 hover:text-red-300 transition"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        {!loading && notifications.length > 0 && (
          <p className="mt-6 text-xs text-zinc-500">
            {unreadCount} unread notification
            {unreadCount !== 1 && "s"}
          </p>
        )}
      </section>
    </main>
  );
}
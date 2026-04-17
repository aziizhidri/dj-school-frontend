"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import NotificationItem from "../../components/NotificationItem";
import { protectRoute } from "../../lib/protect";
import { api } from "../../lib/api";
import { useRouter } from "next/navigation";

export default function NotificationsPage() {
  const router = useRouter();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  useEffect(() => {
    protectRoute(router);
  }, [router]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setPageError("");
        const response = await api("/notifications/me");
        setNotifications(response?.data || []);
      } catch (err) {
        setPageError(err.message || "Failed to load notifications");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const handleMarkedRead = (notificationId) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notificationId ? { ...item, is_read: true, isRead: true } : item
      )
    );
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="mx-auto max-w-4xl px-4 py-8 md:px-6">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Notifications
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            Booking updates
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-zinc-400">
            Stay on top of confirmations, declines, and system updates.
          </p>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-sm text-zinc-400">
            Loading notifications...
          </div>
        ) : null}

        {!loading && pageError ? (
          <div className="rounded-2xl border border-red-900 bg-red-950/40 p-6 text-sm text-red-300">
            {pageError}
          </div>
        ) : null}

        {!loading && !pageError && notifications.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-sm text-zinc-400">
            No notifications yet.
          </div>
        ) : null}

        {!loading && !pageError && notifications.length > 0 ? (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkedRead={handleMarkedRead}
              />
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
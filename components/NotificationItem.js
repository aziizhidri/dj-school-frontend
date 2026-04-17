"use client";

import { useState } from "react";
import { api } from "../lib/api";

export default function NotificationItem({ notification, onMarkedRead }) {
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState("");

  const isRead = notification.is_read ?? notification.isRead ?? false;
  const message = notification.message || "No message";

  const handleMarkRead = async () => {
    if (isRead) return;

    try {
      setLoading(true);
      setLocalError("");

      await api(`/notifications/${notification.id}/read`, {
        method: "PATCH",
      });

      onMarkedRead(notification.id);
    } catch (err) {
      setLocalError(err.message || "Failed to mark notification as read");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`rounded-2xl border p-5 transition ${
        isRead
          ? "border-zinc-800 bg-zinc-950"
          : "border-zinc-700 bg-zinc-900"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm leading-6 text-zinc-200">{message}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-zinc-500">
            {isRead ? "Read" : "Unread"}
          </p>
        </div>

        {!isRead ? (
          <button
            onClick={handleMarkRead}
            disabled={loading}
            className="shrink-0 rounded-full border border-zinc-700 px-4 py-2 text-xs text-zinc-300 transition hover:border-zinc-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Saving..." : "Mark as read"}
          </button>
        ) : null}
      </div>

      {localError ? (
        <div className="mt-4 rounded-xl border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          {localError}
        </div>
      ) : null}
    </div>
  );
}
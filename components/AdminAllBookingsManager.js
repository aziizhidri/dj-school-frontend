"use client";

import { useEffect, useState, useCallback } from "react";
import { api } from "../lib/api";
import toast from "react-hot-toast";

export default function AdminAllBookingsManager() {
  // All bookings list
  const [bookings, setBookings] = useState([]);

  // Track loading per row action
  const [loadingId, setLoadingId] = useState(null);

  /**
   * Fetch all bookings from backend
   */
  const fetchBookings = useCallback(async () => {
    try {
      const res = await api("/course-bookings");
      const data = res?.data || [];
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load bookings", err);
      toast.error("Failed to load bookings");
      setBookings([]);
    }
  }, []);

  /**
   * Load bookings on mount
   */
  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  /**
   * Handle action for confirmed bookings only
   * Keeps backend as source of truth by refreshing after update
   */
  const handleAction = async (id, status) => {
    try {
      setLoadingId(id);

      await api(`/course-bookings/${id}/status`, {
        method: "PUT",
        body: { status },
      });

      await fetchBookings();

      if (status === "cancelled") {
        toast.success("Booking cancelled");
      }
    } catch (err) {
      console.error("Action failed", err);
      toast.error("Failed to update booking");
    } finally {
      setLoadingId(null);
    }
  };

  /**
   * Empty state
   */
  if (bookings.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-center text-sm text-zinc-400">
        No bookings found
      </div>
    );
  }

  return (
    <section className="mt-10">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white">All Course Bookings</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Full overview of course bookings and confirmed booking cancellations.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950">
        <table className="w-full text-left">
          <thead className="bg-black text-sm text-zinc-400">
            <tr>
              <th className="p-4 font-medium">Student</th>
              <th className="p-4 font-medium">Course</th>
              <th className="p-4 font-medium">Instructor</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Requested At</th>
              <th className="p-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((b) => {
              const isLoading = loadingId === b.id;
              const normalizedStatus = b.status?.toLowerCase();

              return (
                <tr
                  key={b.id}
                  className="border-t border-zinc-800 text-white transition hover:bg-zinc-900/60"
                >
                  <td className="p-4">{b.student_name || "—"}</td>
                  <td className="p-4">{b.course_title || "—"}</td>
                  <td className="p-4">{b.instructor_name || "—"}</td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        normalizedStatus === "pending"
                          ? "bg-yellow-600 text-white"
                          : normalizedStatus === "confirmed"
                          ? "bg-green-600 text-white"
                          : normalizedStatus === "cancelled"
                          ? "bg-zinc-600 text-white"
                          : "bg-red-600 text-white"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>

                  <td className="p-4">
                    {b.created_at
                      ? new Date(b.created_at).toLocaleString()
                      : "—"}
                  </td>

                  <td className="p-4 text-right">
                    {normalizedStatus === "confirmed" && (
                      <button
                        onClick={() => handleAction(b.id, "cancelled")}
                        disabled={isLoading}
                        className="rounded-md bg-zinc-700 px-3 py-1.5 text-sm text-white transition hover:bg-zinc-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isLoading ? "..." : "Cancel"}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
"use client";

import { useEffect, useState, useCallback } from "react";
import { api } from "../lib/api";
import toast from "react-hot-toast";

export default function AdminCourseBookingsManager() {
  const [bookings, setBookings] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  /**
   * Fetch bookings (stable)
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

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  /**
   * Confirm / Decline (ONLY for pending — untouched logic)
   */
  const handleAction = async (id, status) => {
    try {
      setLoadingId(id);

      await api(`/course-bookings/${id}/status`, {
        method: "PUT",
        body: { status },
      });

      // Optimistic update (your original logic)
      setBookings((prev) =>
        prev.map((b) =>
          b.id === id ? { ...b, status } : b
        )
      );

      // ✅ Toast feedback
      if (status === "confirmed") {
        toast.success("Booking confirmed");
      } else if (status === "declined") {
        toast.success("Booking declined");
      }

    } catch (err) {
      console.error("Action failed", err);
      toast.error("Failed to update booking");
    } finally {
      setLoadingId(null);
    }
  };

  const pendingBookings = bookings.filter(
    (b) => b.status?.toLowerCase() === "pending"
  );

  return (
    <section className="mt-10">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white">
          Pending Course Bookings
        </h2>
        <p className="text-sm text-zinc-400">
          Review and approve incoming booking requests.
        </p>
      </div>

      {pendingBookings.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-center text-sm text-zinc-400">
          No pending bookings
        </div>
      ) : (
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
              {pendingBookings.map((b) => {
                const isLoading = loadingId === b.id;

                return (
                  <tr
                    key={b.id}
                    className="border-t border-zinc-800 text-white hover:bg-zinc-900/60 transition"
                  >
                    <td className="p-4">{b.student_name || "—"}</td>
                    <td className="p-4">{b.course_title || "—"}</td>
                    <td className="p-4">{b.instructor_name || "—"}</td>

                    <td className="p-4">
                      <span className="rounded-full bg-yellow-600 px-2.5 py-1 text-xs font-medium text-white">
                        {b.status}
                      </span>
                    </td>

                    <td className="p-4">
                      {b.created_at
                        ? new Date(b.created_at).toLocaleString()
                        : "—"}
                    </td>

                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() =>
                          handleAction(b.id, "confirmed")
                        }
                        disabled={isLoading}
                        className="rounded-md bg-green-600 px-3 py-1.5 text-sm text-white transition hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? "..." : "Confirm"}
                      </button>

                      <button
                        onClick={() =>
                          handleAction(b.id, "declined")
                        }
                        disabled={isLoading}
                        className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white transition hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? "..." : "Decline"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
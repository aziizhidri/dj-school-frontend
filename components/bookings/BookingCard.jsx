"use client";

import { useState } from "react";
import { api } from "../../lib/api";
import BookingStatusBadge from "./BookingStatusBadge";
import { toast } from "react-hot-toast";

export default function BookingCard({
  booking,
  onBookingCancelled,
}) {
  const [loading, setLoading] = useState(false);

  const course = booking.course || {};
  const instructor = booking.instructor || {};

  const canCancel =
    booking.status === "pending" || booking.status === "confirmed";

  const handleCancel = async () => {
    if (!canCancel || loading) return;

    const confirmCancel = confirm(
      "Are you sure you want to cancel this booking?"
    );
    if (!confirmCancel) return;

    setLoading(true);

    try {
      await api(`/course-bookings/${booking.id}`, {
        method: "DELETE",
      });

      toast.success("Booking cancelled");
      onBookingCancelled(booking.id);
    } catch (err) {
      console.error("Cancel failed:", err);
      toast.error("Failed to cancel booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">
            {course.title || "Course unavailable"}
          </h3>

          <p className="mt-1 text-sm text-zinc-400">
            Instructor:{" "}
            <span className="text-zinc-300">
              {instructor?.name || "Not assigned"}
            </span>
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            Booked on{" "}
            {booking.created_at
              ? new Date(booking.created_at).toLocaleDateString()
              : "-"}
          </p>

          {/* ✅ FIXED: status message properly placed */}
          <p className="mt-2 text-xs text-zinc-500">
            {booking.status === "pending" && "Waiting for admin approval"}
            {booking.status === "confirmed" && "Your spot is secured"}
            {booking.status === "declined" && "This request was declined"}
            {booking.status === "cancelled" && "You cancelled this booking"}
          </p>
        </div>

        <BookingStatusBadge status={booking.status} />
      </div>

      {canCancel && (
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleCancel}
            disabled={loading}
            className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
          >
            {loading ? "Cancelling..." : "Cancel Booking"}
          </button>
        </div>
      )}
    </div>
  );
}
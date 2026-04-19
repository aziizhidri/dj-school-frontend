"use client";

import { useState } from "react";
import { api } from "../lib/api";
import toast from "react-hot-toast";

export default function CourseCard({ course }) {
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);
  const [open, setOpen] = useState(false);

  const seatsLeft =
  Number(course.max_seats) - Number(course.confirmed_count || 0);

const isFull = seatsLeft <= 0;

  const handleBooking = async () => {
  if (booked || isFull) return;

  setLoading(true);

  try {
    await api("/course-bookings", {
      method: "POST",
      body: {
        courseId: course.id,
        instructorId: course.instructor?.id || null,
      },
    });

    setBooked(true);
    toast.success("Request sent. Awaiting approval.");

    // ✅ REFRESH COURSES DATA
    window.location.reload();

  } catch (err) {
    if (err.message === "Course is full") {
      toast.error("This course just became full.");
      setBooked(true);

      // ✅ ALSO REFRESH HERE
      window.location.reload();
    } else {
      toast.error(err.message || "Booking failed");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      {/* CARD */}
      <div
        onClick={() => setOpen(true)}
        className="cursor-pointer rounded-2xl border border-zinc-800 bg-zinc-950 p-5 transition hover:border-zinc-700 hover:bg-zinc-900/40"
      >
        <h2 className="text-lg font-semibold text-white">
          {course.title}
        </h2>

        <p className="text-sm text-zinc-400 mt-2 line-clamp-2">
          {course.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-zinc-500">
            {course.price} DT
          </span>

          {/* Availability indicator */}
          <span
            className={`text-xs font-medium ${
              isFull
                ? "text-red-400"
                : "text-green-400"
            }`}
          >
            {isFull
              ? "Full"
              : `${seatsLeft} seats left`}
          </span>
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="w-full max-w-md rounded-2xl bg-zinc-950 border border-zinc-800 p-6 relative">
            
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-zinc-500 hover:text-white"
            >
              ✕
            </button>

            {/* Title */}
            <h2 className="text-xl font-semibold text-white">
              {course.title}
            </h2>

            {/* Description */}
            <p className="text-sm text-zinc-400 mt-3">
              {course.description}
            </p>

            {/* Info */}
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <p>💰 Price: {course.price} DT</p>
              <p>📅 Duration: {course.duration} weeks</p>
              <p>🎚 Level: {course.level || "—"}</p>

              {/* Availability */}
              <p
                className={`font-medium ${
                  isFull
                    ? "text-red-400"
                    : "text-green-400"
                }`}
              >
                {isFull
                  ? "This course is full"
                  : `${seatsLeft} seats remaining`}
              </p>
            </div>

            {/* Action */}
            <button
              onClick={handleBooking}
              disabled={loading || booked || isFull}
              className={`mt-6 w-full rounded-lg py-2 text-sm font-medium transition
                ${
                  booked
                    ? "bg-green-600 text-white"
                    : isFull
                    ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                    : "bg-white text-black hover:bg-zinc-200"
                }
                disabled:opacity-60
              `}
            >
              {loading
                ? "Sending..."
                : booked
                ? "Requested"
                : isFull
                ? "Full"
                : "Request Enrollment"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
"use client";

import { useState } from "react";
import { api } from "../lib/api";

export default function CourseCard({ course }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | success | error
  const [error, setError] = useState("");

  const instructorId =
    course.instructor_id ||
    course.instructorId ||
    course.instructor?.id ||
    null;

  const instructorName =
    course.instructor_name ||
    course.instructor?.fullName ||
    course.instructor?.name ||
    "Not assigned yet";

  const handleEnroll = async () => {
    setError("");
    setStatus("idle");

    if (!course?.id) {
      setError("Course not found");
      return;
    }

    if (!instructorId) {
      setError("This course is missing an instructor. Backend response must include instructor_id.");
      return;
    }

    try {
      setLoading(true);

      await api("/course-bookings", {
        method: "POST",
        body: JSON.stringify({
          courseId: course.id,
          instructorId,
        }),
      });

      setStatus("success");
    } catch (err) {
      setError(err.message || "Enrollment failed");
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <div>
        <h2 className="text-lg font-semibold">{course.title}</h2>

        <p className="mt-2 text-sm text-zinc-400">
          Instructor: {instructorName}
        </p>

        {course.description ? (
          <p className="mt-2 text-sm text-zinc-500">{course.description}</p>
        ) : null}
      </div>

      <div className="mt-5 space-y-3">
        {status === "success" ? (
          <div className="rounded-lg border border-green-900 bg-green-950/40 p-3">
            <p className="text-sm font-medium text-green-400">
              Enrollment request sent
            </p>
            <p className="text-xs text-zinc-400">
              Waiting for admin approval
            </p>
          </div>
        ) : null}

        {error ? <p className="text-sm text-red-400">{error}</p> : null}

        <button
          onClick={handleEnroll}
          disabled={loading || status === "success"}
          className="w-full rounded bg-white py-2 text-sm font-medium text-black transition hover:bg-zinc-200 disabled:opacity-50"
        >
          {loading
            ? "Sending..."
            : status === "success"
            ? "Enrolled"
            : "Enroll in Course"}
        </button>
      </div>
    </div>
  );
}
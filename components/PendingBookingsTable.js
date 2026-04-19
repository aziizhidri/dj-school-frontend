"use client";

import { useState } from "react";

export default function PendingBookingsTable({ bookings, onAction }) {
  const [loadingId, setLoadingId] = useState(null);

  const handleAction = async (id, status) => {
    setLoadingId(id);
    await onAction(id, status);
    setLoadingId(null);
  };

  if (!bookings || bookings.length === 0) {
    return (
      <div className="bg-[#111] border border-gray-800 rounded-xl p-6 text-center text-gray-400">
        No bookings found
      </div>
    );
  }

  return (
    <div className="bg-[#111] border border-gray-800 rounded-xl overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-black text-gray-400 text-sm">
          <tr>
            <th className="p-4">Student</th>
            <th>Course</th>
            <th>Instructor</th>
            <th>Status</th>
            <th>Requested At</th>
            <th className="text-right pr-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b) => (
            <tr key={b.id} className="border-t border-gray-800 text-white">
              {/* ✅ FIXED */}
              <td className="p-4">{b.student_name}</td>
              <td>{b.course_title}</td>
              <td>{b.instructor_name || "—"}</td>

              {/* ✅ STATUS BADGE */}
              <td>
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    b.status === "pending"
                      ? "bg-yellow-600"
                      : b.status === "confirmed"
                      ? "bg-green-600"
                      : "bg-red-600"
                  }`}
                >
                  {b.status}
                </span>
              </td>

              <td>{new Date(b.created_at).toLocaleString()}</td>

              <td className="text-right pr-4 space-x-2">
                {/* only show actions if pending */}
                {b.status === "pending" && (
                  <>
                    <button
                      onClick={() => handleAction(b.id, "confirmed")}
                      disabled={loadingId === b.id}
                      className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm"
                    >
                      {loadingId === b.id ? "..." : "Confirm"}
                    </button>

                    <button
                      onClick={() => handleAction(b.id, "declined")}
                      disabled={loadingId === b.id}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
                    >
                      Decline
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
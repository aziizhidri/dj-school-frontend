"use client";

export default function AdminStatsCards({ stats }) {
  if (!stats) return null;

  const cards = [
    { label: "Total Users", value: stats.totalUsers },
    { label: "Total Courses", value: stats.totalCourses },
    { label: "Total Instructors", value: stats.totalInstructors },
    { label: "Pending Bookings", value: stats.pendingBookings },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-[#111] border border-gray-800 rounded-xl p-4 shadow"
        >
          <p className="text-gray-400 text-sm">{card.label}</p>
          <h2 className="text-2xl font-bold text-white mt-1">
            {card.value ?? 0}
          </h2>
        </div>
      ))}
    </div>
  );
}
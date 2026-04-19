"use client";

import BookingCard from "./BookingCard";

export default function MyBookingsList({
  bookings,
  onBookingCancelled,
}) {
  const pending = bookings.filter((b) => b.status === "pending");
  const confirmed = bookings.filter((b) => b.status === "confirmed");
  const history = bookings.filter(
    (b) => b.status === "declined" || b.status === "cancelled"
  );

  const Section = ({ title, items }) => {
    if (items.length === 0) return null;

    return (
      <div className="mb-8">
        <h2 className="mb-4 text-sm uppercase tracking-wider text-zinc-400">
          {title}
        </h2>

        <div className="space-y-4">
          {items.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onBookingCancelled={onBookingCancelled}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <Section title="Pending" items={pending} />
      <Section title="Confirmed" items={confirmed} />
      <Section title="History" items={history} />
    </>
  );
}
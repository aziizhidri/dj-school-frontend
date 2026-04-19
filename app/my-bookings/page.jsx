"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { protectRoute } from "../../lib/protect";
import { getUser } from "../../lib/auth";
import { api } from "../../lib/api";
import MyBookingsList from "../../components/bookings/MyBookingsList";
import EmptyBookingsState from "../../components/bookings/EmptyBookingsState";

export default function MyBookingsPage() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    protectRoute("student");
    setUser(getUser());
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api("/course-bookings/me");
      setBookings(res?.data || []);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingCancelled = (bookingId) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId
          ? { ...booking, status: "cancelled" }
          : booking
      )
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-8">
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-zinc-400">
            Student Space
          </p>
          <h1 className="text-3xl font-bold text-white">My Bookings</h1>
          <p className="mt-2 text-zinc-400">
            Track your course booking requests and manage active bookings.
          </p>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 text-zinc-300">
            Loading your bookings...
          </div>
        ) : bookings.length === 0 ? (
          <EmptyBookingsState />
        ) : (
          <MyBookingsList
            bookings={bookings}
            currentUser={user}
            onBookingCancelled={handleBookingCancelled}
          />
        )}
      </main>
    </div>
  );
}
import Link from "next/link";

export default function EmptyBookingsState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900/60 p-10 text-center">
      <h3 className="text-lg font-semibold text-white">
        No bookings yet
      </h3>

      <p className="mt-2 text-sm text-zinc-400">
        You haven’t booked any courses yet. Start exploring and reserve your spot.
      </p>

      <Link
        href="/courses"
        className="mt-5 inline-block rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition hover:opacity-90"
      >
        Browse Courses
      </Link>
    </div>
  );
}
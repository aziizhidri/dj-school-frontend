"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import { protectRoute } from "../../lib/protect";
import { getUser } from "../../lib/auth";

export default function DashboardPage() {
  const router = useRouter();
  const user = getUser();

  useEffect(() => {
    protectRoute(router);
  }, [router]);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Dashboard
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Welcome {user?.fullName || ""}
          </h1>

          <p className="mt-3 max-w-2xl text-sm text-zinc-400 md:text-base">
            {user?.role === "student"
              ? "Browse courses and start your DJ journey."
              : "Manage platform operations and bookings."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          
          {/* STUDENT ONLY */}
          {user?.role === "student" && (
            <button
              onClick={() => router.push("/courses")}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-left hover:border-zinc-600"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                Explore
              </p>
              <h2 className="mt-3 text-xl font-semibold">Courses</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Book DJ training sessions
              </p>
            </button>
          )}

          {/* NOTIFICATIONS (ALL ROLES) */}
          <button
            onClick={() => router.push("/notifications")}
            className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-left hover:border-zinc-600"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Track
            </p>
            <h2 className="mt-3 text-xl font-semibold">Notifications</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Check updates and system messages
            </p>
          </button>

          {/* ADMIN BLOCK */}
          {(user?.role === "admin_staff" || user?.role === "admin_owner") && (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                Admin
              </p>
              <h2 className="mt-3 text-xl font-semibold">Admin Panel</h2>
              <p className="mt-2 text-sm text-zinc-400">
                (Coming soon) Manage bookings and operations
              </p>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}
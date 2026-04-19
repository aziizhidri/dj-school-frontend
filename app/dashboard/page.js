"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import { protectRoute } from "../../lib/protect";
import { getUser } from "../../lib/auth";
import { useNotifications } from "../../hooks/useNotifications";

import AdminCoursesManager from "../../components/AdminCoursesManager";
import AdminCourseBookingsManager from "../../components/AdminCourseBookingsManager";
import AdminAllBookingsManager from "../../components/AdminAllBookingsManager";

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [authorized, setAuthorized] = useState(false);

  // ✅ SINGLE SOURCE OF TRUTH (no duplicate fetch)
  const { unreadCount, loading: notifLoading } = useNotifications();

  /**
   * Protect route + load user (no flicker)
   */
  useEffect(() => {
    const ok = protectRoute(router);

    if (ok) {
      const storedUser = getUser();
      setUser(storedUser);
      setAuthorized(true);
    }
  }, [router]);

  const isAdmin =
    user?.role === "admin_staff" || user?.role === "admin_owner";

  /**
   * Prevent UI flash
   */
  if (!authorized || notifLoading) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-zinc-500 text-sm">Loading dashboard...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Dashboard
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Welcome {user?.fullName || ""}
          </h1>

          <p className="mt-3 text-sm text-zinc-400">
            {user?.role === "student"
              ? "Browse courses and start your DJ journey."
              : "Manage platform operations and bookings."}
          </p>
        </div>

        {isAdmin ? (
          <>
            {/* Admin Flow: act → review → manage */}
            <AdminCourseBookingsManager />
            <AdminAllBookingsManager />
            <AdminCoursesManager />
          </>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {/* Courses */}
            <button
              onClick={() => router.push("/courses")}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 
              hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-200"
            >
              <p className="text-lg font-medium">Courses</p>
              <p className="text-sm text-zinc-400 mt-1">
                Explore and book available courses
              </p>
            </button>

            {/* Notifications */}
            <button
              onClick={() => router.push("/notifications")}
              className={`relative rounded-2xl border p-6 transition-all duration-200
                ${
                  unreadCount > 0
                    ? "border-red-500 bg-red-950/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                    : "border-zinc-800 bg-zinc-950 hover:bg-zinc-900 hover:border-zinc-700"
                }
              `}
            >
              <p className="text-lg font-medium">Notifications</p>
              <p className="text-sm text-zinc-400 mt-1">
                Stay updated with your activity
              </p>

              {unreadCount > 0 && (
                <span className="absolute top-3 right-3 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-red-500 text-[10px] font-medium text-white">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
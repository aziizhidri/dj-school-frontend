"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout, getUser } from "../lib/auth";
import { useEffect, useState } from "react";
import { useNotifications } from "../hooks/useNotifications";

export default function Navbar() {
  const pathname = usePathname();

  const [user, setUser] = useState(null);

  const { unreadCount } = useNotifications();

  useEffect(() => {
    const storedUser = getUser();
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  const isStudent = user?.role === "student";

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-900 bg-black/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        
        {/* Logo */}
        <Link
          href="/dashboard"
          className="text-sm font-semibold tracking-[0.15em] text-white hover:opacity-80 transition"
        >
          DJ SCHOOL
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm">
          
          <Link
            href="/dashboard"
            className={`transition ${
              pathname === "/dashboard"
                ? "text-white"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            Dashboard
          </Link>

          {isStudent && (
  <>
    <Link
      href="/courses"
      className={`transition ${
        pathname === "/courses"
          ? "text-white"
          : "text-zinc-500 hover:text-white"
      }`}
    >
      Courses
    </Link>

    <Link
      href="/my-bookings"
      className={`transition ${
        pathname === "/my-bookings"
          ? "text-white"
          : "text-zinc-500 hover:text-white"
      }`}
    >
      My Bookings
    </Link>
  </>
)}
          {/* Notifications */}
          <Link
            href="/notifications"
            className={`relative transition ${
              pathname === "/notifications"
                ? "text-white"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            Notifications

            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-3 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-red-500 text-[10px] font-medium text-white">
                {unreadCount}
              </span>
            )}
          </Link>

          {/* Divider */}
          <div className="h-4 w-px bg-zinc-800" />

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="text-zinc-500 hover:text-red-400 transition"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
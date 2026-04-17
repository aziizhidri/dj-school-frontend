"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout, getUser } from "../lib/auth";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [user, setUser] = useState(null);

  // ✅ FIX: load user AFTER mount
  useEffect(() => {
    const storedUser = getUser();
    setUser(storedUser);
  }, []);

  const isStudent = user?.role === "student";
  const isAdmin =
    user?.role === "admin_staff" || user?.role === "admin_owner";

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        
        {/* Logo */}
        <button
          onClick={() => router.push("/dashboard")}
          className="text-left"
        >
          <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500">
            DJ School
          </p>

          {/* ✅ SAFE RENDER */}
          <p className="mt-1 text-sm font-medium text-white">
            {!user ? "Loading..." : isStudent ? "Student Portal" : "Admin Portal"}
          </p>
        </button>

        {/* NAV */}
        <nav className="flex items-center gap-2 md:gap-3">
          
          <Link
            href="/dashboard"
            className={`rounded-full px-4 py-2 text-sm ${
              pathname === "/dashboard"
                ? "bg-white text-black"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
            }`}
          >
            Dashboard
          </Link>

          {/* STUDENT ONLY */}
          {isStudent && (
            <Link
              href="/courses"
              className={`rounded-full px-4 py-2 text-sm ${
                pathname === "/courses"
                  ? "bg-white text-black"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              Courses
            </Link>
          )}

          <Link
            href="/notifications"
            className={`rounded-full px-4 py-2 text-sm ${
              pathname === "/notifications"
                ? "bg-white text-black"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
            }`}
          >
            Notifications
          </Link>

          <button
            onClick={logout}
            className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-300 hover:border-zinc-600 hover:text-white"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import CourseCard from "../../components/CourseCard";
import { protectRoute } from "../../lib/protect";
import { getUser } from "../../lib/auth";
import { api } from "../../lib/api";
import { useRouter } from "next/navigation";

export default function CoursesPage() {
  const router = useRouter();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [authorized, setAuthorized] = useState(false);

  /**
   * Protect route + role
   */
  useEffect(() => {
    const ok = protectRoute(router);

    if (!ok) return;

    const user = getUser();

    if (user?.role !== "student") {
      router.replace("/dashboard");
    } else {
      setAuthorized(true);
    }
  }, [router]);

  /**
   * Fetch courses
   */
  useEffect(() => {
    if (!authorized) return;

    const fetchCourses = async () => {
      try {
        const response = await api("/courses");
        setCourses(response?.data || []);
      } catch (err) {
        setError(err.message || "Failed to load courses");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [authorized]);

  /**
   * Prevent UI flash
   */
  if (!authorized) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-zinc-500 text-sm">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Courses
          </p>

          <h1 className="mt-2 text-3xl font-semibold">
            Choose your next step
          </h1>

          <p className="mt-3 text-sm text-zinc-400 max-w-md">
            Browse available courses and request enrollment. Once approved,
            your schedule and instructor will be assigned.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-zinc-400 text-sm">
            Loading courses...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && courses.length === 0 && (
          <div className="border border-zinc-800 bg-zinc-950 rounded-xl p-6 text-center text-zinc-400 text-sm">
            No courses available right now.
          </div>
        )}

        {/* Courses grid */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Booking explanation (UX clarity boost) */}
        {!loading && courses.length > 0 && (
          <div className="mt-8 text-xs text-zinc-500 border-t border-zinc-800 pt-4">
            Booking a course sends a request. You’ll be notified once it is approved.
          </div>
        )}
      </section>
    </main>
  );
}
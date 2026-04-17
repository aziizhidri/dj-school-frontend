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

  useEffect(() => {
    protectRoute(router);

    const user = getUser();

    if (user?.role !== "student") {
      router.replace("/dashboard");
    } else {
      setAuthorized(true);
    }
  }, [router]);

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

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <h1 className="text-3xl font-semibold mb-2">Courses</h1>

        <p className="text-sm text-zinc-400 mb-6">
          Enroll in a course. Schedule will be assigned after approval.
        </p>

        {loading && (
          <p className="text-zinc-400">Loading courses...</p>
        )}

        {error && (
          <p className="text-red-400">{error}</p>
        )}

        {!loading && !error && courses.length === 0 && (
          <p className="text-zinc-500">No courses available.</p>
        )}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </main>
  );
}
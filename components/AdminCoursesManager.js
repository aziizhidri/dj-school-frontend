"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import toast from "react-hot-toast";

export default function AdminCoursesManager() {
  const [courses, setCourses] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    duration: "",
    instructorId: "",
    level: "",
    maxSeats: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await api("/courses");
      const data = res?.data || [];
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load courses", err);
      toast.error("Failed to load courses");
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    if (!form.title || !form.price || !form.duration || !form.maxSeats) {
      toast.error("Please fill all required fields");
      return false;
    }

    if (isNaN(form.price) || isNaN(form.duration) || isNaN(form.maxSeats)) {
      toast.error("Price, duration and seats must be numbers");
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      const payload = {
        title: form.title,
        description: form.description,
        price: Number(form.price),
        duration: Number(form.duration),
        instructorId: form.instructorId
          ? Number(form.instructorId)
          : null,
        level: form.level,
        maxSeats: Number(form.maxSeats),
      };

      if (editingId) {
        await api(`/courses/${editingId}`, {
          method: "PUT",
          body: payload,
        });
        toast.success("Course updated");
      } else {
        await api("/courses", {
          method: "POST",
          body: payload,
        });
        toast.success("Course created");
      }

      resetForm();
      fetchCourses();
    } catch (err) {
      console.error("Save failed", err);
      toast.error("Failed to save course");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (course) => {
    setForm({
      title: course.title || "",
      description: course.description || "",
      price: course.price?.toString() || "",
      duration: course.duration?.toString() || "",
      instructorId: course.instructor_id?.toString() || "",
      level: course.level || "",
      maxSeats: course.max_seats?.toString() || "",
    });

    setEditingId(course.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this course?")) return;

    try {
      await api(`/courses/${id}`, {
        method: "DELETE",
      });

      setCourses((prev) => prev.filter((c) => c.id !== id));
      toast.success("Course deleted");
    } catch (err) {
      let message = "Unable to delete course.";

      if (
        err?.data?.message === "Cannot delete course with active bookings"
      ) {
        message =
          "Cannot delete this course: it has active bookings. Cancel them first.";
      } else if (err?.message) {
        message = err.message;
      }

      toast.error(message);
    }
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      price: "",
      duration: "",
      instructorId: "",
      level: "",
      maxSeats: "",
    });
    setEditingId(null);
  };

  return (
    <section className="mt-10">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white">
          Manage Courses
        </h2>
        <p className="text-sm text-zinc-400">
          Create, update and manage available courses.
        </p>
      </div>

      {/* FORM */}
      <div className="bg-zinc-950 border border-zinc-800 p-5 rounded-2xl mb-6 space-y-3">
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="input" />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" className="input" />

        <div className="grid grid-cols-2 gap-3">
          <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Price" className="input" />
          <input type="number" name="duration" value={form.duration} onChange={handleChange} placeholder="Duration (weeks)" className="input" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input name="instructorId" value={form.instructorId} onChange={handleChange} placeholder="Instructor ID" className="input" />
          <input name="level" value={form.level} onChange={handleChange} placeholder="Level" className="input" />
        </div>

        <input type="number" name="maxSeats" value={form.maxSeats} onChange={handleChange} placeholder="Max Seats" className="input" />

        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-white text-black px-5 py-2 rounded-md font-medium transition hover:opacity-90 disabled:opacity-60"
          >
            {loading
              ? "Saving..."
              : editingId
              ? "Update Course"
              : "Create Course"}
          </button>

          {editingId && (
            <button
              onClick={resetForm}
              className="text-zinc-400 hover:text-white text-sm"
            >
              Cancel edit
            </button>
          )}
        </div>
      </div>

      {/* COURSE LIST */}
      <div className="space-y-3">
        {courses.map((c) => {
          const hasActiveBookings =
            Number(c.confirmed_count) > 0 || Number(c.pending_count) > 0;

          return (
            <div
              key={c.id}
              className="border border-zinc-800 p-4 rounded-xl flex justify-between items-center hover:bg-zinc-900/60 transition"
            >
              <div>
                <p className="text-white font-medium">{c.title}</p>

                <p className="text-sm text-zinc-400">
                  {c.price} DT • {c.level} • {c.duration} weeks • {c.max_seats} seats
                </p>

                {/* 🔥 NEW: Booking visibility */}
                <p className="text-xs text-zinc-500 mt-1">
                  {c.confirmed_count} confirmed • {c.pending_count} pending
                </p>

                {/* 🔥 NEW: UX explanation */}
                {hasActiveBookings && (
                  <p className="text-xs text-red-400 mt-1">
                    Cancel all bookings before deleting
                  </p>
                )}
              </div>

              <div className="space-x-4 text-sm">
                <button
                  onClick={() => handleEdit(c)}
                  className="text-yellow-400 hover:text-yellow-300"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(c.id)}
                  disabled={hasActiveBookings}
                  className={`${
                    hasActiveBookings
                      ? "text-zinc-600 cursor-not-allowed"
                      : "text-red-400 hover:text-red-300"
                  }`}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
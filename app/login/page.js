"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../lib/api";
import { setToken, setUser, getToken } from "../../lib/auth";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();

  // Form state
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // Loading state
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    const token = getToken();
    if (token) {
      router.replace("/dashboard");
    }
  }, [router]);

  /**
   * Handle input changes
   */
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  /**
   * Handle login submit
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return; // prevent double submit
    setLoading(true);

    try {
      const response = await api("/auth/login", {
        method: "POST",
        body: form,
      });

      const token = response?.data?.accessToken;
      const user = response?.data?.user;

      if (!token || !user) {
        throw new Error("Authentication failed");
      }

      // Store auth data
      setToken(token);
      setUser(user);

      toast.success("Welcome back");

      // Small delay for UX smoothness
      setTimeout(() => {
        router.replace("/dashboard");
      }, 300);

    } catch (err) {
      let message = "Login failed";

      try {
        const parsed = JSON.parse(err.message);
        if (parsed.message) message = parsed.message;
      } catch {}

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-[0_0_40px_rgba(0,0,0,0.35)]">

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            DJ School
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            Login
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Access your dashboard and manage your activity.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="admin@test.com"
              className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm outline-none transition focus:border-zinc-600 focus:ring-1 focus:ring-zinc-700"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm outline-none transition focus:border-zinc-600 focus:ring-1 focus:ring-zinc-700"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-white px-4 py-3 text-sm font-medium text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}
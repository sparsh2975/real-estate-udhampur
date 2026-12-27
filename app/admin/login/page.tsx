"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Couldn't reach the server — check your connection.");
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-forest-deep px-6 text-warm-white">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border border-gold/25 bg-forest-light/30 p-8"
      >
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50">
            <Lock size={16} className="text-gold" />
          </span>
          <div>
            <h1 className="font-serif text-xl">Admin sign in</h1>
            <p className="text-[13px] text-sage">Real Estate Udhampur</p>
          </div>
        </div>

        <label htmlFor="password" className="mb-2 block text-[13px] text-sage">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoFocus
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-warm-white/25 bg-transparent px-4 py-3 text-[15px] focus:border-gold"
        />

        {error && (
          <p className="mt-3 text-[13px] text-red-300" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-full bg-gold px-6 py-3 text-[15px] font-medium text-forest-deep transition-colors duration-300 hover:bg-gold-light disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}

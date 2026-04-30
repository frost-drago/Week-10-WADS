// app/register/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        setIsLoading(false);
        return;
      }

      // If successful, redirect them to the login page so they can sign in!
      router.push("/login?registered=true");
    } catch (err) {
      setError("An unexpected error occurred.");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center mt-12">
      <div className="bg-white p-8 rounded-3xl shadow-xl border-4 border-cyan-200 w-full max-w-md transform transition-all hover:shadow-2xl hover:-translate-y-1">
        <h1 className="text-3xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-500 mb-6">
          Join the Vibe! ✨
        </h1>

        {error && (
          <div className="bg-rose-100 text-rose-600 p-3 rounded-xl mb-4 text-center font-semibold animate-bounce">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="flex flex-col gap-4 mb-6">
          <input
            type="text"
            placeholder="Your Name (Optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-4 py-3 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-cyan-400 focus:outline-none transition-colors"
          />
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-purple-400 focus:outline-none transition-colors"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-4 py-3 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-fuchsia-400 focus:outline-none transition-colors"
            required
            minLength={6}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold py-3 rounded-2xl shadow-md hover:opacity-90 active:scale-95 transition-all disabled:opacity-50"
          >
            {isLoading ? "Creating Account..." : "Sign Up 🚀"}
          </button>
        </form>

        <p className="text-center text-slate-500 font-medium">
          Already have an account?{" "}
          <Link href="/login" className="text-cyan-500 hover:text-cyan-600 underline decoration-2 underline-offset-4">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
}
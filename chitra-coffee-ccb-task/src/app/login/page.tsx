"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn("credentials", { redirect: false, email, password });
    if (res?.ok) router.replace("/dashboard");
    else setError(res?.error || "Invalid credentials");
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-lg p-6 shadow-xl"
      >
        <h2 className="text-xl font-semibold text-red-500 mb-4">Sign in</h2>
        <label className="block text-sm text-gray-300 mb-1">Email</label>
        <input
          className="w-full mb-3 rounded bg-black border border-zinc-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-600"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label className="block text-sm text-gray-300 mb-1">Password</label>
        <input
          className="w-full mb-4 rounded bg-black border border-zinc-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-600"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}

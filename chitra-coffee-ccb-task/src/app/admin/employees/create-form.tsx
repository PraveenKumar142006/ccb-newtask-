"use client";
import { useState } from "react";

export default function CreateEmployeeForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const res = await fetch("/api/admin/employees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, password }),
    });
    if (res.ok) {
      setMessage("Employee created");
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
    } else {
      const data = await res.json().catch(() => ({}));
      setMessage(data.error || "Failed to create employee");
    }
  }

  return (
    <form onSubmit={onSubmit} className="bg-zinc-900 border border-zinc-800 rounded p-4 space-y-3">
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm text-gray-300">Name</label>
          <input className="w-full bg-black border border-zinc-700 rounded px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm text-gray-300">Email</label>
          <input type="email" className="w-full bg-black border border-zinc-700 rounded px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm text-gray-300">Phone</label>
          <input className="w-full bg-black border border-zinc-700 rounded px-3 py-2" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm text-gray-300">Password</label>
          <input type="password" className="w-full bg-black border border-zinc-700 rounded px-3 py-2" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
      </div>
      <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded" type="submit">Create Employee</button>
      {message && <p className="text-sm text-gray-300">{message}</p>}
    </form>
  );
}

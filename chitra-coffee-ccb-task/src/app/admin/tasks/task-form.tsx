"use client";
import { useState } from "react";

export default function TaskForm({ employees }: { employees: { id: string; name: string }[] }) {
  const [assignedToId, setAssignedToId] = useState(employees[0]?.id || "");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("LOW");
  const [shortNotes, setShortNotes] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const res = await fetch("/api/admin/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ assignedToId, name, category, priority, shortNotes }),
    });
    if (res.ok) {
      setMessage("Task assigned");
      setName("");
      setCategory("");
      setPriority("LOW");
      setShortNotes("");
    } else {
      const data = await res.json().catch(() => ({}));
      setMessage(data.error || "Failed to assign task");
    }
  }

  return (
    <form onSubmit={onSubmit} className="bg-zinc-900 border border-zinc-800 rounded p-4 space-y-3">
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm text-gray-300">Employee</label>
          <select className="w-full bg-black border border-zinc-700 rounded px-3 py-2" value={assignedToId} onChange={(e) => setAssignedToId(e.target.value)}>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>{e.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-300">Task Name</label>
          <input className="w-full bg-black border border-zinc-700 rounded px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm text-gray-300">Category</label>
          <input className="w-full bg-black border border-zinc-700 rounded px-3 py-2" value={category} onChange={(e) => setCategory(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm text-gray-300">Priority</label>
          <select className="w-full bg-black border border-zinc-700 rounded px-3 py-2" value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
            <option value="NO_LIMIT">No time limit</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm text-gray-300">Short Notes</label>
        <textarea className="w-full bg-black border border-zinc-700 rounded px-3 py-2" value={shortNotes} onChange={(e) => setShortNotes(e.target.value)} rows={3} />
      </div>
      <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded" type="submit">Assign Task</button>
      {message && <p className="text-sm text-gray-300">{message}</p>}
    </form>
  );
}

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminHome() {
  const session = await getServerSession(authOptions);
  if ((session?.user as any)?.role !== "ADMIN") {
    return <p>Unauthorized</p>;
  }
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  const tasks = await prisma.task.findMany({ orderBy: { createdAt: "desc" }, take: 10 });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
        <div className="flex gap-3">
          <Link href="/admin/employees" className="bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded">Manage Employees</Link>
          <Link href="/admin/tasks" className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded">Assign Tasks</Link>
        </div>
      </div>
      <section>
        <h3 className="text-lg font-semibold mb-2">Recent Tasks</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {tasks.map((t) => (
            <div key={t.id} className="border border-zinc-800 rounded p-3 bg-zinc-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-sm text-gray-400">Priority: {t.priority}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded bg-zinc-800">{t.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-2">Employees</h3>
        <div className="grid md:grid-cols-3 gap-3">
          {users.map((u) => (
            <div key={u.id} className="border border-zinc-800 rounded p-3 bg-zinc-900">
              <p className="font-medium">{u.name}</p>
              <p className="text-sm text-gray-400">{u.email}</p>
              <p className="text-xs text-gray-500">{u.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

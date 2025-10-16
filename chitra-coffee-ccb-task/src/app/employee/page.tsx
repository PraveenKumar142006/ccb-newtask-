import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function EmployeeHome() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id as string | undefined;
  const tasks = userId
    ? await prisma.task.findMany({ where: { assignedToId: userId }, orderBy: { createdAt: "desc" } })
    : [];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">My Tasks</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {tasks.map((t) => (
          <div key={t.id} className="border border-zinc-800 rounded p-4 bg-zinc-900">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-gray-400">Priority: {t.priority}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded bg-zinc-800">{t.status}</span>
            </div>
            <div className="flex gap-2">
              <form action={`/employee/task/${t.id}/accept`} method="post">
                <button className="bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-1 rounded" type="submit">Accept</button>
              </form>
              <form action={`/employee/task/${t.id}/decline`} method="post">
                <button className="bg-yellow-600 hover:bg-yellow-700 text-white text-sm px-3 py-1 rounded" type="submit">Decline</button>
              </form>
              <Link href={`/employee/task/${t.id}`} className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm px-3 py-1 rounded">Update</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

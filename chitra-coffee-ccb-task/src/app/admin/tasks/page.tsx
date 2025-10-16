import { prisma } from "@/lib/prisma";
import TaskForm from "./task-form";

export default async function TasksPage() {
  const employees = await prisma.user.findMany({ where: { role: "EMPLOYEE" }, orderBy: { name: "asc" } });
  const tasks = await prisma.task.findMany({ include: { assignedTo: true }, orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Assign Tasks</h2>
      </div>
      <TaskForm employees={employees} />
      <div className="grid gap-3">
        {tasks.map((t) => (
          <div key={t.id} className="border border-zinc-800 rounded p-3 bg-zinc-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-sm text-gray-400">To: {t.assignedTo.name} • Priority: {t.priority}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded bg-zinc-800">{t.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

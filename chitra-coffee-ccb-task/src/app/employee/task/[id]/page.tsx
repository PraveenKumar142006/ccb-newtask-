import { prisma } from "@/lib/prisma";

export default async function TaskDetail({ params }: { params: { id: string } }) {
  const task = await prisma.task.findUnique({ where: { id: params.id }, include: { updates: true, assignedTo: true } });
  if (!task) return <p>Task not found</p>;
  async function update(data: any) {}
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{task.name}</h2>
      <p className="text-gray-300">Assigned to: {task.assignedTo.name}</p>
      <div className="flex gap-2">
        <form action={`/employee/task/${task.id}/update`} method="post">
          <input type="hidden" name="stage" value="STARTED" />
          <button className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm px-3 py-1 rounded" type="submit">Mark Started</button>
        </form>
        <form action={`/employee/task/${task.id}/update`} method="post">
          <input type="hidden" name="stage" value="HALF_FINISHED" />
          <button className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm px-3 py-1 rounded" type="submit">Mark Half Finished</button>
        </form>
        <form action={`/employee/task/${task.id}/update`} method="post">
          <input type="hidden" name="stage" value="FINISHED" />
          <button className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm px-3 py-1 rounded" type="submit">Mark Finished</button>
        </form>
        <form action={`/employee/task/${task.id}/complete`} method="post">
          <button className="bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-1 rounded" type="submit">Mark Completed</button>
        </form>
      </div>
      <div className="space-y-2">
        <h3 className="font-semibold">Updates</h3>
        {task.updates.map((u) => (
          <div key={u.id} className="border border-zinc-800 rounded p-2">
            <p className="text-sm">{u.stage} — {new Date(u.createdAt).toLocaleString()}</p>
            {u.notes && <p className="text-xs text-gray-300">{u.notes}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

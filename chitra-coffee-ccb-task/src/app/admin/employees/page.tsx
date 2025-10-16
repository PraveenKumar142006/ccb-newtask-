import { prisma } from "@/lib/prisma";
import CreateEmployeeForm from "./create-form";

export default async function EmployeesPage() {
  const employees = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Employees</h2>
      </div>
      <CreateEmployeeForm />
      <div className="grid md:grid-cols-3 gap-3">
        {employees.map((e) => (
          <div key={e.id} className="border border-zinc-800 rounded p-3 bg-zinc-900">
            <p className="font-medium">{e.name}</p>
            <p className="text-sm text-gray-400">{e.email}</p>
            <p className="text-xs text-gray-500">{e.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

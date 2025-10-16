import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role as string | undefined;
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <p className="text-gray-300">Welcome, {session?.user?.name}</p>
      <div className="flex gap-3">
        {role === "ADMIN" && (
          <Link href="/admin" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">
            Admin Panel
          </Link>
        )}
        <Link href="/employee" className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded">
          Employee Tasks
        </Link>
      </div>
    </div>
  );
}

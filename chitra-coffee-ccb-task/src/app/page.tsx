import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-red-500 mb-4">Chitra Coffee – CCB Task</h2>
        <p className="text-gray-300 mb-6">Good Coffee, Good Day</p>
        <Link
          href="/login"
          className="inline-block bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
}

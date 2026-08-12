"use client"
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-5">
      <h2 className="text-2xl font-bold mb-8">Dashboard</h2>

      <nav className="space-y-3">
        <Link
          href="/dashboard"
          className="block rounded-lg px-4 py-2 hover:bg-slate-800"
        >
          User Dashboard
        </Link>

        <Link
          href="/dashboard/admin"
          className="block rounded-lg px-4 py-2 hover:bg-slate-800"
        >
          Admin Dashboard
        </Link>

        <Link
          href="/profile"
          className="block rounded-lg px-4 py-2 hover:bg-slate-800"
        >
          Profile
        </Link>

        <Link
          href="/settings"
          className="block rounded-lg px-4 py-2 hover:bg-slate-800"
        >
          Settings
        </Link>
      </nav>
    </aside>
  );
}
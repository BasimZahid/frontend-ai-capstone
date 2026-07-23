import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI Frontend Capstone",
  description: "Modern frontend engineering capstone project",
};

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 px-4 dark:bg-zinc-900">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          AI Frontend Capstone
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          A responsive web app built with Next.js, React, and Tailwind CSS.
        </p>
      </div>
      <Link
        href="/settings"
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        Open Settings
      </Link>
    </main>
  );
}

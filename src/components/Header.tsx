"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/discover", label: "Discover" },
  { href: "/favorites", label: "Favorites" },
] as const;

export default function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/discover?search=${encodeURIComponent(trimmed)}` : "/discover");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-violet-500/20 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2"
          aria-label="GameVault home"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-500/30 transition-transform group-hover:scale-105"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-white"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 11h4M8 9v4" />
              <path d="M15 12h.01" />
              <path d="M18 10h.01" />
              <rect x="2" y="6" width="20" height="12" rx="2" />
            </svg>
          </span>
          <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-xl font-bold tracking-tight text-transparent">
            GameVault
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-violet-500/10 hover:text-violet-200"
            >
              {label}
            </Link>
          ))}
        </nav>

        <form
          role="search"
          onSubmit={handleSearchSubmit}
          className="order-last flex w-full min-w-0 flex-1 items-center gap-2 sm:order-none sm:ml-auto sm:w-auto sm:max-w-md lg:max-w-lg"
        >
          <label htmlFor="header-search" className="sr-only">
            Search games
          </label>
          <input
            id="header-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search games..."
            className="min-w-0 flex-1 rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-violet-500/60 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
          />
          <button
            type="submit"
            aria-label="Search"
            className="shrink-0 rounded-lg bg-gradient-to-r from-violet-600 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-600/25 transition-all hover:from-violet-500 hover:to-violet-400 hover:shadow-violet-500/40 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
          >
            Search
          </button>
        </form>

        <details className="relative ml-auto md:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-center rounded-lg border border-zinc-700/80 bg-zinc-900/80 p-2 text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-violet-200 [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Open menu</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-zinc-700/80 bg-zinc-900/95 p-2 shadow-xl shadow-black/40 backdrop-blur-md"
          >
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-violet-500/10 hover:text-violet-200"
              >
                {label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

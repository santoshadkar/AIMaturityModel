"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export function SiteHeader() {
  const { data: session, status } = useSession();

  return (
    <header className="border-b border-slate-200 bg-white print:hidden">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link href="/" className="shrink-0 text-sm font-semibold text-slate-900">
          AI Maturity Navigator
        </Link>
        <nav className="flex items-center gap-3 text-sm sm:gap-4">
          {status === "authenticated" && session?.user ? (
            <>
              <Link href="/dashboard" className="font-medium text-slate-600 hover:text-slate-900">
                Dashboard
              </Link>
              <span className="hidden max-w-[10rem] truncate text-slate-400 sm:inline">
                {session.user.email}
              </span>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="font-medium text-slate-600 hover:text-slate-900"
              >
                Sign out
              </button>
            </>
          ) : status === "loading" ? null : (
            <>
              <Link href="/login" className="font-medium text-slate-600 hover:text-slate-900">
                Sign in
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-indigo-600 px-3 py-2 font-semibold text-white hover:bg-indigo-700 sm:px-4"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

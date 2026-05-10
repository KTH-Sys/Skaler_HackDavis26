"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { setCurrentUserId, getCurrentUserId } from "@/lib/session";
import type { UserSummary } from "@/lib/types";

export function UserPicker() {
  const router = useRouter();
  const [users, setUsers] = useState<UserSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (getCurrentUserId()) {
      router.replace("/feed");
      return;
    }
    fetch("/api/users")
      .then((r) => r.json())
      .then((d) => setUsers(d.users))
      .catch(() => setError("Couldn't load users. Is the dev server running?"));
  }, [router]);

  function pick(id: string) {
    setCurrentUserId(id);
    router.push("/feed");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-5 pb-12 pt-10">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">Volunteer Match</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Who's swiping today?</h1>
        <p className="mt-1 text-sm text-neutral-500">Pick a profile to demo. (Real auth lives in v2.)</p>
      </header>

      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}

      {!users && !error && (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-neutral-200/70" />
          ))}
        </div>
      )}

      {users && (
        <ul className="space-y-3">
          {users.map((u) => (
            <li key={u._id}>
              <button
                onClick={() => pick(u._id)}
                className="group flex w-full items-center gap-4 rounded-2xl bg-white p-4 text-left shadow-sm ring-1 ring-neutral-200 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <Image
                  src={u.avatarUrl}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover"
                  unoptimized
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{u.name}</p>
                  <p className="truncate text-xs text-neutral-500">
                    {(u.skills ?? []).slice(0, 3).join(" · ")}
                  </p>
                </div>
                <span className="text-indigo-600 opacity-0 transition group-hover:opacity-100">→</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

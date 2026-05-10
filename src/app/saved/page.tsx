"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { getCurrentUserId } from "@/lib/session";
import type { SavedItem } from "@/lib/types";

export default function SavedPage() {
  const router = useRouter();
  const [items, setItems] = useState<SavedItem[] | null>(null);

  useEffect(() => {
    const id = getCurrentUserId();
    if (!id) {
      router.replace("/");
      return;
    }
    fetch(`/api/saves?userId=${id}`)
      .then((r) => r.json())
      .then((d) => setItems(d.saves));
  }, [router]);

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-4 pb-24 pt-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">Your list</p>
        <h1 className="text-2xl font-bold tracking-tight">Saved opportunities</h1>
      </header>

      {!items && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-neutral-200/70" />
          ))}
        </div>
      )}

      {items && items.length === 0 && (
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-neutral-200">
          <div className="text-5xl">📭</div>
          <p className="mt-4 text-sm text-neutral-600">
            Nothing saved yet. Swipe right on something in the feed.
          </p>
        </div>
      )}

      {items && items.length > 0 && (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-stretch gap-3 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200"
            >
              <div className="relative h-24 w-24 flex-shrink-0">
                <Image src={item.imageUrl} alt="" fill className="object-cover" unoptimized />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center py-2 pr-3">
                <p className="truncate text-xs font-medium text-neutral-500">{item.orgName}</p>
                <p className="truncate font-semibold leading-tight">{item.role}</p>
                <div className="mt-1 flex items-center gap-3 text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {item.timeCommitment}</span>
                  <span className="inline-flex items-center gap-1 truncate"><MapPin className="h-3 w-3" /> {item.location}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <BottomNav />
    </main>
  );
}

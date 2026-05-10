"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { OpportunityCard } from "@/components/OpportunityCard";
import { BottomNav } from "@/components/BottomNav";
import { getCurrentUserId } from "@/lib/session";
import type { FeedItem, UserSummary } from "@/lib/types";

export default function FeedPage() {
  const router = useRouter();
  const [me, setMe] = useState<UserSummary | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [items, setItems] = useState<FeedItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = getCurrentUserId();
    if (!id) {
      router.replace("/");
      return;
    }
    setUserId(id);
    Promise.all([
      fetch(`/api/users/${id}`).then((r) => r.json()),
      fetch(`/api/feed?userId=${id}`).then((r) => r.json()),
    ])
      .then(([userRes, feedRes]) => {
        setMe(userRes.user);
        setItems(feedRes.feed);
      })
      .catch(() => setError("Couldn't load your feed."));
  }, [router]);

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-4 pb-24 pt-6">
      <header className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">For you</p>
          <h1 className="text-2xl font-bold tracking-tight">{me ? `Hey, ${me.name.split(" ")[0]}` : "Feed"}</h1>
        </div>
        {me && (
          <Image
            src={me.avatarUrl}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover ring-2 ring-white shadow"
            unoptimized
          />
        )}
      </header>

      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}

      {!items && !error && (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-2xl bg-neutral-200/70" />
          ))}
        </div>
      )}

      {items && items.length === 0 && (
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-neutral-200">
          <p className="text-sm text-neutral-600">No opportunities yet.</p>
        </div>
      )}

      {items && userId && (
        <div className="space-y-4">
          {items.map((item) => (
            <OpportunityCard key={item.id} item={item} userId={userId} />
          ))}
        </div>
      )}

      <BottomNav />
    </main>
  );
}

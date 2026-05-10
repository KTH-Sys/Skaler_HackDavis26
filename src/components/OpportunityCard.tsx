"use client";

import Image from "next/image";
import { Bookmark, Clock, MapPin, Sparkles, Users } from "lucide-react";
import { useState } from "react";
import type { FeedItem } from "@/lib/types";

type Props = {
  item: FeedItem;
  userId: string;
};

export function OpportunityCard({ item, userId }: Props) {
  const [saved, setSaved] = useState(item.saved);
  const [pending, setPending] = useState(false);

  async function toggle() {
    if (pending) return;
    const next = !saved;
    setSaved(next);
    setPending(true);
    try {
      const res = await fetch("/api/saves", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          opportunityId: item.id,
          action: next ? "save" : "unsave",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      // Roll back on failure so the bookmark reflects truth.
      setSaved(!next);
    } finally {
      setPending(false);
    }
  }

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200">
      <div className="relative h-44 w-full bg-neutral-100">
        <Image src={item.imageUrl} alt="" fill className="object-cover" unoptimized />
        <div className="absolute inset-x-0 top-0 flex items-center gap-2 bg-gradient-to-b from-black/55 to-transparent p-3 pr-4">
          <div className="h-7 w-7 overflow-hidden rounded-full ring-2 ring-white/80">
            <Image src={item.orgLogoUrl} alt="" width={28} height={28} className="h-full w-full object-cover" unoptimized />
          </div>
          <span className="text-sm font-semibold text-white drop-shadow">{item.orgName}</span>
          {item.score >= 70 && (
            <span className="ml-auto rounded-full bg-emerald-500/90 px-2 py-0.5 text-xs font-bold tracking-wide text-white shadow">
              {item.score}% match
            </span>
          )}
        </div>

        <button
          onClick={toggle}
          aria-label={saved ? "Unsave" : "Save"}
          className={`absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full shadow transition ${
            saved
              ? "bg-indigo-600 text-white"
              : "bg-white text-neutral-700 hover:bg-neutral-50"
          }`}
        >
          <Bookmark className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="space-y-3 p-5">
        <div>
          <h2 className="text-lg font-bold leading-tight tracking-tight">{item.role}</h2>
          <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{item.description}</p>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 p-3 ring-1 ring-indigo-100">
          <div className="flex items-start gap-2">
            <Sparkles className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" />
            <p className="text-sm font-medium text-indigo-900">{item.reason}</p>
          </div>
        </div>

        {item.skillsNeeded.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.skillsNeeded.slice(0, 4).map((s) => (
              <span key={s} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700">
                {s}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-1.5 border-t border-neutral-100 pt-3 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {item.timeCommitment}</span>
            <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {item.location}</span>
          </div>
          {item.socialProof && (
            <div className="inline-flex items-center gap-1 text-emerald-700">
              <Users className="h-3.5 w-3.5" /> {item.socialProof}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

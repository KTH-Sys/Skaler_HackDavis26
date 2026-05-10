"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bookmark, Layers, LogOut } from "lucide-react";
import { clearCurrentUserId } from "@/lib/session";

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  function logout() {
    clearCurrentUserId();
    router.replace("/");
  }

  const tab = (href: string, label: string, Icon: typeof Layers) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium ${
          active ? "text-indigo-600" : "text-neutral-500"
        }`}
      >
        <Icon className="h-5 w-5" />
        {label}
      </Link>
    );
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-neutral-200 bg-white/90 backdrop-blur">
      <div className="flex">
        {tab("/feed", "Feed", Layers)}
        {tab("/saved", "Saved", Bookmark)}
        <button
          onClick={logout}
          className="flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium text-neutral-500"
        >
          <LogOut className="h-5 w-5" />
          Switch
        </button>
      </div>
    </nav>
  );
}

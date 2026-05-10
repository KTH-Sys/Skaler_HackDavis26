"use client";

const KEY = "vm.userId";

export function getCurrentUserId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(KEY);
}

export function setCurrentUserId(id: string) {
  window.localStorage.setItem(KEY, id);
}

export function clearCurrentUserId() {
  window.localStorage.removeItem(KEY);
}

"use client";

import { useSyncExternalStore } from "react";

/** The visitor's own Gemini key. It stays in this browser and is never part of exported progress. */
const KEY = "aptitude.gemini-key";
const listeners = new Set<() => void>();
let blocked: string | null = null; // Used until the page closes when the browser refuses to store.

function readKey(): string {
  try {
    return localStorage.getItem(KEY) ?? blocked ?? "";
  } catch {
    return blocked ?? "";
  }
}

export function saveOwnKey(key: string) {
  blocked = key || null;
  try {
    if (key) localStorage.setItem(KEY, key);
    else localStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((l) => l());
}

export const useOwnKey = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      window.addEventListener("storage", l);
      return () => {
        listeners.delete(l);
        window.removeEventListener("storage", l);
      };
    },
    readKey,
    () => "",
  );

// ---------- How many requests are left ----------

export type AiStatus = { available: boolean; left: number; limit: number; resetsAt: string };

let status: AiStatus | null = null;
let loading = false;
const statusListeners = new Set<() => void>();

export async function refreshStatus() {
  if (loading) return;
  loading = true;
  try {
    const r = await fetch("/api/ai/status");
    if (r.ok) status = await r.json();
  } catch {} // Unknown is fine: the server decides anyway.
  loading = false;
  statusListeners.forEach((l) => l());
}

export const useAiStatus = () =>
  useSyncExternalStore(
    (l) => {
      statusListeners.add(l);
      if (!status) void refreshStatus();
      return () => statusListeners.delete(l);
    },
    () => status,
    () => null,
  );

// ---------- Requests ----------

export type AiFailure = { code: string; message: string; resetsAt?: string };
export type AiReply<T> = { ok: true; data: T } | { ok: false; error: AiFailure };

export async function postAi<T>(path: string, body: unknown, signal?: AbortSignal): Promise<AiReply<T>> {
  const own = readKey();
  try {
    const r = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(own && { "x-gemini-key": own }) },
      body: JSON.stringify(body),
      signal,
    });
    const data = await r.json().catch(() => null);
    if (r.ok && data) return { ok: true, data };
    return { ok: false, error: data?.error ?? { code: "server", message: "The site couldn’t finish this. Try again in a minute." } };
  } catch {
    return { ok: false, error: { code: "network", message: "Couldn’t reach the site. Check your connection and try again." } };
  } finally {
    void refreshStatus();
  }
}

/** "at 1:30 pm", or "tomorrow at 12:30 pm" */
export function resetTime(iso: string) {
  const at = new Date(iso);
  const time = at.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  return at.toDateString() === new Date().toDateString() ? `at ${time}` : `tomorrow at ${time}`;
}

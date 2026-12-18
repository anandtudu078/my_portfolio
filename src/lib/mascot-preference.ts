"use client";

import { useSyncExternalStore } from "react";

export type MascotPreference = "doraemon" | "shaun" | "off";

const STORAGE_KEY = "portfolio:mascot";
const DEFAULT_MASCOT: MascotPreference = "doraemon";
const listeners = new Set<() => void>();

function isMascotPreference(value: string | null): value is MascotPreference {
  return value === "doraemon" || value === "shaun" || value === "off";
}

function getSnapshot(): MascotPreference {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isMascotPreference(stored) ? stored : DEFAULT_MASCOT;
  } catch {
    return DEFAULT_MASCOT;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function setMascotPreference(preference: MascotPreference) {
  try {
    window.localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    // Keep the in-memory selection usable if browser storage is unavailable.
  }

  listeners.forEach((listener) => listener());
}

export function useMascotPreference() {
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_MASCOT);
}
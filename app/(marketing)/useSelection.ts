"use client";

import { useSyncExternalStore } from "react";

// Keep the shortlist across client-side navigation without storing visitor data.
const empty: string[] = [];
let selection = empty;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function toggle(name: string) {
  selection = selection.includes(name)
    ? selection.filter(item => item !== name)
    : [...selection, name];
  listeners.forEach(update => update());
}

export function useSelection() {
  const selected = useSyncExternalStore(subscribe, () => selection, () => empty);
  return { selected, toggle };
}

import { useSyncExternalStore } from "react";

// Which topics are ticked off, kept in this browser: roadmap id -> topic ids
type Ticks = Record<string, string[]>;

const KEY = "ticked-topics";
const CHANGED = "ticked-topics-changed";
const none: string[] = [];

// Used only when the browser blocks storage, so the page still works this visit
let unsaved: string | null = null;

function read(): string | null {
  try {
    return localStorage.getItem(KEY) ?? unsaved;
  } catch {
    return unsaved;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange); // changes in this tab
  window.addEventListener("storage", onChange); // changes in other tabs
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parse(text: string | null): Ticks {
  try {
    const value = JSON.parse(text ?? "{}");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

export function toggleTopic(roadmapId: string, topicId: string) {
  const ticks = parse(read());
  const done = ticks[roadmapId] ?? none;
  ticks[roadmapId] = done.includes(topicId)
    ? done.filter((id) => id !== topicId)
    : [...done, topicId];

  const text = JSON.stringify(ticks);
  try {
    localStorage.setItem(KEY, text);
    unsaved = null;
  } catch {
    unsaved = text;
  }
  window.dispatchEvent(new Event(CHANGED));
}

/** Ids of the ticked topics, per roadmap id. */
export function useTicks(): Ticks {
  return parse(useSyncExternalStore(subscribe, read, () => null));
}

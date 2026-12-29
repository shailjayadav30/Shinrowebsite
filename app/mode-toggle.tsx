"use client";

import { useSyncExternalStore } from "react";

type Mode = "light" | "dark";

// The mode lives in data-mode on <html>. A script in layout.tsx restores the
// saved value before the page is painted.
function readMode(): Mode {
  return document.documentElement.dataset.mode === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-mode"],
  });
  return () => observer.disconnect();
}

function applyMode(mode: Mode) {
  document.documentElement.setAttribute("data-mode", mode);
  try {
    localStorage.setItem("mode", mode);
  } catch {
    // Storage can be blocked; the mode still applies to this visit.
  }
}

export default function ModeToggle() {
  const mode = useSyncExternalStore(subscribe, readMode, () => "light");
  const other = mode === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => applyMode(other)}
      className="cursor-pointer w-full rounded-lg px-3 py-2 text-left text-label font-medium hover:bg-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {other === "dark" ? "Dark mode" : "Light mode"}
    </button>
  );
}

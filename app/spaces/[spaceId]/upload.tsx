"use client";

import { useRef, useState, type DragEvent } from "react";

type Props = {
  /** A small button in place of the large drop area */
  compact: boolean;
  disabled: boolean;
  onFile: (file: File) => void;
};

/** Takes the syllabus PDF. */
export default function Upload({ compact, disabled, onFile }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function take(file: File | undefined) {
    if (file && !disabled) onFile(file);
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    take(event.dataTransfer.files[0]);
  }

  const picker = (
    <>
      <input
        ref={input}
        type="file"
        accept="application/pdf,.pdf"
        aria-label="Syllabus PDF"
        onChange={(event) => {
          take(event.target.files?.[0]);
          event.target.value = ""; // lets the same file be chosen again
        }}
        className="hidden"
      />
      <button
        type="button"
        disabled={disabled}
        onClick={() => input.current?.click()}
        className={`cursor-pointer rounded-full font-medium disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          compact
            ? "border border-muted px-5 py-2.5 text-label hover:bg-highlight"
            : "bg-primary px-7 py-4 text-body text-on-primary shadow-subtle hover:bg-primary-hover"
        }`}
      >
        {compact ? "Add another PDF" : "Choose PDF"}
      </button>
    </>
  );

  if (compact) return picker;

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`flex min-h-80 flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-12 text-center ${
        dragging ? "border-primary bg-highlight" : "border-muted/50 bg-highlight/50"
      }`}
    >
      <svg
        viewBox="0 0 64 80"
        aria-hidden="true"
        className="mb-6 h-24 -rotate-3 text-primary"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 3h34l19 19v49a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6Z" className="fill-paper" />
        <path d="M42 3v13a6 6 0 0 0 6 6h13M15 38h34M15 49h34M15 60h20" />
      </svg>
      <p className="mb-5 font-display text-subheading font-semibold">
        {dragging ? "Drop it here" : "Drop your syllabus PDF here"}
      </p>
      {picker}
    </div>
  );
}

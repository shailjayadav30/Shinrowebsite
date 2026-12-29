"use client";

import { useRef, useState, type ChangeEvent } from "react";

export default function UploadButton() {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const chosen = event.target.files?.[0];
    if (!chosen) return;
    // The picker can also be opened from the navbar, so bring the result into view
    event.target.parentElement?.scrollIntoView({ block: "center" });

    if (chosen.name.toLowerCase().endsWith(".pdf")) {
      // TODO: send the file to the API once it is connected
      setFile(chosen);
      setError("");
    } else {
      setFile(null);
      setError("That file isn't a PDF. Choose your syllabus as a PDF.");
    }
    // Lets the same file be chosen again
    event.target.value = "";
  }

  return (
    <div>
      <input
        ref={input}
        id="syllabus-file"
        type="file"
        accept="application/pdf,.pdf"
        aria-label="Syllabus PDF"
        onChange={handleChange}
        className="hidden"
      />
      <button
        type="button"
        onClick={() => input.current?.click()}
        className="cursor-pointer rounded-full bg-primary px-7 py-4 text-body font-medium text-on-primary shadow-subtle hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {file ? "Choose a different PDF" : "Upload syllabus PDF"}
      </button>
      <p
        role="status"
        className={`mt-3 min-h-5 text-label break-words ${error ? "text-danger" : "text-muted"}`}
      >
        {error || (file ? `Selected: ${file.name}` : "")}
      </p>
    </div>
  );
}

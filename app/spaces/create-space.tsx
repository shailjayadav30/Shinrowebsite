"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createSpace, errorText } from "../api";

export default function CreateSpace() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = String(new FormData(form).get("name")).trim();
    setError("");
    setSending(true);
    try {
      const space = await createSpace(name);
      form.reset();
      router.push(`/spaces/${space.id}`);
    } catch (failure) {
      setError(errorText(failure));
    }
    setSending(false);
  }

  return (
    <form onSubmit={submit} className="max-w-2xl">
      <label htmlFor="space-name" className="text-label font-medium">
        New space
      </label>
      <div className="mt-1.5 flex flex-wrap gap-3">
        <input
          id="space-name"
          name="name"
          required
          maxLength={200}
          pattern=".*\S.*"
          autoComplete="off"
          placeholder="Semester 3"
          className="min-w-0 flex-1 basis-56 rounded-xl border border-muted bg-paper px-4 py-3 text-body shadow-subtle placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
        <button
          type="submit"
          disabled={sending}
          className="cursor-pointer rounded-full bg-primary px-6 py-3 text-body font-medium whitespace-nowrap text-on-primary shadow-subtle hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-60"
        >
          Create space
        </button>
      </div>
      <p role="alert" className="mt-2 min-h-5 text-label text-danger">
        {error}
      </p>
    </form>
  );
}

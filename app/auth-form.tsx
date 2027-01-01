"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type ComponentProps, type FormEvent } from "react";
import { errorText, logIn, signUp, useUser } from "./api";

function Field({ label, hint, ...input }: { label: string; hint?: string } & ComponentProps<"input">) {
  return (
    <label className="block">
      <span className="text-label font-medium">{label}</span>
      <input
        required
        {...input}
        className="mt-1.5 block w-full rounded-xl border border-muted bg-paper px-4 py-3 text-body shadow-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      />
      {hint && <span className="mt-1.5 block text-label text-muted">{hint}</span>}
    </label>
  );
}

/** The page to go to afterwards. Only pages of this site are accepted. */
function safePath(next: string | null) {
  return next && /^\/(?![/\\])/.test(next) ? next : "/spaces";
}

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const creating = mode === "signup";
  const user = useUser();
  const router = useRouter();
  const next = safePath(useSearchParams().get("next"));
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  // Runs after a successful log in, and for users who were signed in already
  useEffect(() => {
    if (user) router.replace(next);
  }, [user, router, next]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    setError("");
    setSending(true);
    try {
      if (creating) await signUp(String(data.get("name")).trim(), email, password);
      else await logIn(email, password);
      // Next.js keeps this page in memory, so don't leave the password in it
      form.reset();
    } catch (failure) {
      setError(errorText(failure));
    }
    setSending(false);
  }

  return (
    <>
      <form onSubmit={submit} className="mt-8 space-y-5">
        {creating && <Field label="Name" name="name" autoComplete="name" maxLength={60} pattern=".*\S.*" />}
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete={creating ? "new-password" : "current-password"}
          minLength={creating ? 8 : undefined}
          maxLength={128}
          hint={creating ? "At least 8 characters." : undefined}
        />
        <p role="alert" className="min-h-5 text-label text-danger">
          {error}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="w-full cursor-pointer rounded-full bg-primary px-7 py-4 text-body font-medium text-on-primary shadow-subtle hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-60"
        >
          {creating ? "Sign up" : "Log in"}
        </button>
      </form>
      <p className="mt-6 text-body text-muted">
        {creating ? "Already have an account?" : "New to Shinro?"}{" "}
        <Link
          href={`${creating ? "/login" : "/signup"}?next=${encodeURIComponent(next)}`}
          className="rounded-sm font-medium text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          {creating ? "Log in" : "Sign up"}
        </Link>
      </p>
    </>
  );
}

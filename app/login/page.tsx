import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "../auth-form";

export const metadata: Metadata = { title: "Log in | Shinro" };

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-md flex-1 px-5 pt-8 pb-16 font-sans sm:pt-16">
      <h1 className="font-display text-display font-bold tracking-tight">Log in</h1>
      <p className="mt-3 text-subheading text-pretty text-muted">Your roadmaps are saved in your account.</p>
      <Suspense>
        <AuthForm mode="login" />
      </Suspense>
    </main>
  );
}

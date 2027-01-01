import type { Metadata } from "next";
import SignedIn from "../signed-in";
import SpaceList from "./space-list";

export const metadata: Metadata = { title: "My spaces | Shinro" };

export default function SpacesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-8 pb-16 font-sans sm:px-8 sm:pt-10">
      <h1 className="font-display text-display font-bold tracking-tight">My spaces</h1>
      <SignedIn>
        <SpaceList />
      </SignedIn>
    </main>
  );
}

import type { Metadata } from "next";
import UploadButton from "../upload-button";

export const metadata: Metadata = { title: "My roadmaps | Shinro" };

export default function Roadmaps() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-10 pb-10 font-sans sm:px-8">
      <h1 className="font-display text-display font-bold tracking-tight">
        My roadmaps
      </h1>
      <p className="mt-4 mb-7 max-w-md text-subheading text-pretty text-muted">
        You have no roadmaps yet. Upload a syllabus PDF to make your first one.
      </p>
      <UploadButton />
    </main>
  );
}

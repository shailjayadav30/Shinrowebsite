"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { errorText, getSpaces, type SpaceSummary } from "../api";
import { count } from "../count";
import CreateSpace from "./create-space";

export default function SpaceList() {
  const [spaces, setSpaces] = useState<SpaceSummary[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    let left = false;
    getSpaces().then(
      (found) => {
        if (left) return;
        setSpaces(found);
        setError("");
      },
      (failure) => !left && setError(errorText(failure)),
    );
    return () => {
      left = true;
    };
  }, []);

  if (error) {
    return (
      <p role="alert" className="mt-4 text-subheading text-danger">
        {error}
      </p>
    );
  }

  if (!spaces) {
    return (
      <p role="status" className="mt-4 text-subheading text-muted">
        Loading…
      </p>
    );
  }

  const roadmaps = spaces.reduce((sum, space) => sum + space.roadmapCount, 0);

  return (
    <>
      <p className="mt-3 mb-8 max-w-lg text-subheading text-pretty text-muted">
        {spaces.length === 0
          ? "A space keeps the roadmaps of one semester or exam together. Create your first one to add a syllabus."
          : `${count(spaces.length, "space")} with ${count(roadmaps, "roadmap")}`}
      </p>
      <CreateSpace />
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {spaces.map(({ id, name, roadmapCount }) => (
          <li key={id}>
            <Link
              href={`/spaces/${id}`}
              className="flex h-full min-h-40 flex-col justify-between gap-6 rounded-3xl bg-highlight p-7 hover:bg-highlight/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="font-display text-heading font-bold tracking-tight break-words">
                {name}
              </span>
              <span className="text-body tabular-nums">{count(roadmapCount, "roadmap")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

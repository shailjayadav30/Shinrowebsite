"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createRoadmaps, errorText, findSubjects, getSpace, type Space } from "../../api";
import { count } from "../../count";
import { useTicks } from "../../roadmap/store";
import SubjectPicker from "./subject-picker";
import Upload from "./upload";

const MAX_MB = 4; // Vercel, which hosts the back end, refuses requests over 4.5 MB

const linkStyle =
  "rounded-sm text-label font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function SpaceView({ spaceId }: { spaceId: string }) {
  const router = useRouter();
  const ticks = useTicks();
  const [space, setSpace] = useState<Space>();
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  /** What the back end is doing for us right now, empty when idle */
  const [work, setWork] = useState("");
  const [newUpload, setNewUpload] = useState("");
  // False once the user has gone to another page, so that work which finishes
  // later doesn't pull them away from it
  const visible = useRef(false);

  useEffect(() => {
    visible.current = true;
    let left = false;
    getSpace(spaceId).then(
      (found) => {
        if (left) return;
        setSpace(found);
        setLoadError("");
      },
      (failure) => !left && setLoadError(errorText(failure)),
    );
    return () => {
      left = true;
      visible.current = false;
    };
  }, [spaceId]);

  /** Runs a slow job, then shows what it changed, even if it failed halfway. */
  async function run(job: () => Promise<void>) {
    setError("");
    try {
      await job();
    } catch (failure) {
      setError(errorText(failure));
    }
    try {
      setSpace(await getSpace(spaceId));
    } catch {
      // The page keeps what it showed before
    }
    setWork("");
  }

  async function create(uploadId: string, subjectIndexes: number[]) {
    setWork(
      subjectIndexes.length === 1
        ? "Making your roadmap. This can take up to a minute."
        : `Making ${subjectIndexes.length} roadmaps. This can take a few minutes.`,
    );
    const results = await createRoadmaps(uploadId, subjectIndexes);
    const failed = results.filter((result) => result.status === "FAILED");
    if (failed.length > 0) {
      setError(`No roadmap was made for ${failed.map(({ name }) => name).join(", ")}. Try again.`);
    }
    const [first] = results;
    if (results.length === 1 && first.status === "SUCCEEDED" && visible.current) {
      router.push(`/roadmap/${first.roadmap.id}`);
    }
  }

  function addPdf(file: File) {
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("That file isn't a PDF. Choose your syllabus as a PDF.");
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`That PDF is larger than ${MAX_MB} MB. Choose a smaller one.`);
      return;
    }
    void run(async () => {
      setWork("Finding the subjects in your PDF. This can take up to a minute.");
      const { uploadId, subjects } = await findSubjects(spaceId, file);
      const missing = subjects.filter((subject) => !subject.roadmapId);
      setNewUpload(uploadId);
      if (missing.length === 0) {
        setError("This space already has a roadmap for every subject in that PDF.");
      } else if (subjects.length === 1) {
        await create(uploadId, [missing[0].index]);
      }
    });
  }

  if (loadError) {
    return (
      <>
        <p role="alert" className="mb-5 text-subheading text-muted">
          {loadError}
        </p>
        <Link href="/spaces" className={linkStyle}>
          All spaces
        </Link>
      </>
    );
  }

  if (!space) {
    return (
      <p role="status" className="text-subheading text-muted">
        Loading…
      </p>
    );
  }

  const { roadmaps } = space;
  const pickable = space.uploads
    .filter((upload) => upload.canGenerate)
    .map((upload) => ({
      ...upload,
      subjects: upload.subjects.filter((subject) => !subject.roadmapId),
    }))
    .filter((upload) => upload.subjects.length > 0);
  const empty = roadmaps.length === 0 && pickable.length === 0;

  return (
    <>
      <Link href="/spaces" className={linkStyle}>
        All spaces
      </Link>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div className="min-w-0">
          <h1 className="font-display text-display font-bold tracking-tight break-words">
            {space.name}
          </h1>
          <p className="mt-2 text-subheading text-pretty text-muted">
            {empty
              ? "Add a syllabus PDF, then choose which of its subjects become roadmaps."
              : count(roadmaps.length, "roadmap")}
          </p>
        </div>
        {!empty && (
          <div>
            <Upload compact disabled={work !== ""} onFile={addPdf} />
          </div>
        )}
      </div>

      <p
        role="status"
        className={`my-5 min-h-6 text-body ${error && !work ? "text-danger" : "text-muted"}`}
      >
        {work || error}
      </p>

      {empty && <Upload compact={false} disabled={work !== ""} onFile={addPdf} />}

      {pickable.length > 0 && (
        <section aria-labelledby="pick" className="mb-10 max-w-3xl">
          <h2 id="pick" className="font-display text-subheading font-semibold">
            Choose subjects
          </h2>
          <div className="mt-4 space-y-4">
            {pickable.map(({ id, fileName, subjects }) => (
              <SubjectPicker
                key={id}
                fileName={fileName ?? "Syllabus PDF"}
                subjects={subjects}
                startOpen={id === newUpload || roadmaps.length === 0}
                disabled={work !== ""}
                onCreate={(indexes) => void run(() => create(id, indexes))}
              />
            ))}
          </div>
        </section>
      )}

      {roadmaps.length > 0 && (
        <section aria-labelledby="roadmaps" className="max-w-3xl">
          <h2 id="roadmaps" className="font-display text-subheading font-semibold">
            Roadmaps
          </h2>
          <ul className="mt-4 space-y-4">
            {roadmaps.map(({ id, name, subjectGroup, progress }) => (
              <li key={id}>
                <Link
                  href={`/roadmap/${id}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 rounded-3xl bg-highlight p-7 hover:bg-highlight/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="min-w-0">
                    <span className="block font-display text-heading font-bold tracking-tight break-words">
                      {name}
                    </span>
                    {subjectGroup && <span className="mt-1 block text-label">{subjectGroup}</span>}
                  </span>
                  <span className="text-body tabular-nums">
                    {ticks[id]?.length ?? 0} of {count(progress.totalTopics, "topic")} done
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

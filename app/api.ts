import { useSyncExternalStore } from "react";

// Every request goes to /api on this site; next.config.ts forwards it to the
// back end. That keeps the session cookie on the site's own domain.

export type User = { id: string; name: string; email: string };

export type Topic = {
  id: string;
  name: string;
  subTopics: { id: string; name: string }[];
};

export type Roadmap = {
  id: string;
  name: string;
  spaceId: string;
  units: { id: string; name: string; topics: Topic[] }[];
};

export type RoadmapSummary = {
  id: string;
  name: string;
  /** Where the PDF lists the subject, such as "Semester 3" */
  subjectGroup: string | null;
  progress: { totalTopics: number };
};

export type SpaceSummary = { id: string; name: string; roadmapCount: number };

export type Subject = {
  /** Its place in the PDF, used to ask for its roadmap */
  index: number;
  name: string;
  group: string | null;
  /** Set once the space has a roadmap for it */
  roadmapId: string | null;
};

export type Space = {
  id: string;
  name: string;
  roadmaps: RoadmapSummary[];
  uploads: { id: string; fileName: string | null; canGenerate: boolean; subjects: Subject[] }[];
};

/** An error whose message can be shown to the user. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export function errorText(error: unknown) {
  return error instanceof ApiError ? error.message : "Something went wrong. Try again.";
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, init);
  } catch {
    throw new ApiError("Can't reach Shinro. Check your connection and try again.", 0);
  }

  const data = await response.json().catch(() => null);
  if (response.ok) return data as T;

  // The host stops waiting after a while, but the back end usually still finishes
  if (response.status === 504) {
    throw new ApiError("This is taking longer than usual. Reload the page in a few minutes.", 504);
  }

  // Messages of server faults are meant for developers, not for the page
  const message = response.status < 500 && data?.message;
  throw new ApiError(message || "Shinro has a problem right now. Try again in a minute.", response.status);
}

/** A request that needs a signed-in user. Notices when the session has ended. */
async function privateRequest<T>(path: string, init?: RequestInit): Promise<T> {
  try {
    return await request<T>(path, init);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) setUser(null);
    throw error;
  }
}

function json(body: object): RequestInit {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

/* ---------- Session ---------- */

// undefined until the back end has told us who is signed in
let user: User | null | undefined;
let loading = false;
const listeners = new Set<() => void>();

function setUser(next: User | null) {
  user = next;
  listeners.forEach((listener) => listener());
}

async function loadUser() {
  if (loading) return;
  loading = true;
  let found: User | null = null;
  try {
    found = (await request<{ user: User } | null>("/auth/get-session"))?.user ?? null;
  } catch {
    // Treated as signed out; logging in then shows what is wrong
  }
  loading = false;
  // A log in that finished in the meantime is newer than this answer
  if (user === undefined) setUser(found);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (user === undefined) void loadUser();
  return () => {
    listeners.delete(listener);
  };
}

/** The signed-in user, null if there is none, undefined while that loads. */
export function useUser() {
  return useSyncExternalStore(
    subscribe,
    () => user,
    () => undefined,
  );
}

export async function logIn(email: string, password: string) {
  setUser((await request<{ user: User }>("/auth/sign-in/email", json({ email, password }))).user);
}

export async function signUp(name: string, email: string, password: string) {
  setUser((await request<{ user: User }>("/auth/sign-up/email", json({ name, email, password }))).user);
}

export async function logOut() {
  await request("/auth/sign-out", json({}));
  setUser(null);
}

/* ---------- Spaces and roadmaps ---------- */

export async function getSpaces() {
  return (await privateRequest<{ spaces: SpaceSummary[] }>("/spaces")).spaces;
}

export async function createSpace(name: string) {
  return (await privateRequest<{ space: { id: string } }>("/spaces", json({ name }))).space;
}

export async function getSpace(id: string) {
  return (await privateRequest<{ space: Space }>(`/spaces/${encodeURIComponent(id)}`)).space;
}

/** Sends a PDF to a space and waits for the list of subjects in it. */
export function findSubjects(spaceId: string, file: File) {
  const body = new FormData();
  body.append("spaceId", spaceId);
  body.append("pdffile", file);
  return privateRequest<{ uploadId: string; subjects: Subject[] }>("/syllabus/analyze", {
    method: "POST",
    body,
  });
}

type Result =
  | { name: string; status: "SUCCEEDED"; roadmap: { id: string } }
  | { name: string; status: "FAILED"; error: string };

/** Makes one roadmap for each of the chosen subjects, 10 at most. */
export async function createRoadmaps(uploadId: string, subjectIndexes: number[]) {
  const path = `/syllabus/${encodeURIComponent(uploadId)}/roadmaps`;
  return (await privateRequest<{ results: Result[] }>(path, json({ subjectIndexes }))).results;
}

export async function getRoadmap(id: string) {
  const path = `/roadmap/${encodeURIComponent(id)}`;
  return (await privateRequest<{ roadmap: Roadmap }>(path)).roadmap;
}

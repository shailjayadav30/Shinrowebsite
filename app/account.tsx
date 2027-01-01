"use client";

import { useState } from "react";
import { errorText, logOut, useUser } from "./api";

/** The part of the profile menu about the signed-in user. */
export default function Account() {
  const user = useUser();
  const [error, setError] = useState("");

  if (!user) return null;

  return (
    <>
      <div className="mb-1 max-w-60 border-b border-border px-3 pt-2 pb-3 text-label">
        <p className="truncate font-medium">{user.name}</p>
        <p className="truncate text-muted">{user.email}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          setError("");
          logOut().catch((failure) => setError(errorText(failure)));
        }}
        className="w-full cursor-pointer rounded-lg px-3 py-2 text-left text-label font-medium hover:bg-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Log out
      </button>
      {error && (
        <p role="alert" className="max-w-60 px-3 py-2 text-label text-danger">
          {error}
        </p>
      )}
    </>
  );
}

"use client";

import Link from "next/link";
import { useUser } from "./api";

/** The filled button that leads to making a roadmap; new visitors sign up first. */
export default function CreateLink() {
  const user = useUser();
  return (
    <Link
      href={user === null ? "/signup" : "/spaces"}
      className="inline-block self-start rounded-full bg-primary px-7 py-4 text-body font-medium whitespace-nowrap text-on-primary shadow-subtle hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      Create roadmap
    </Link>
  );
}

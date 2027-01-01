"use client";

import Link from "next/link";
import { useUser } from "./api";

const plain =
  "rounded-sm text-label font-medium whitespace-nowrap underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const filled =
  "rounded-full bg-primary px-4 py-2 text-label font-medium whitespace-nowrap text-on-primary hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function NavLinks() {
  const user = useUser();

  if (user === undefined) return null;

  if (user === null) {
    return (
      <>
        <Link href="/login" className={plain}>
          Log in
        </Link>
        <Link href="/signup" className={filled}>
          Sign up
        </Link>
      </>
    );
  }

  return (
    <Link href="/spaces" className={plain}>
      My spaces
    </Link>
  );
}

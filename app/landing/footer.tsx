import Link from "next/link";
import Logo from "../logo";

const links = [
  { href: "/spaces", label: "My spaces" },
  { href: "/login", label: "Log in" },
  { href: "/signup", label: "Sign up" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-10 gap-y-5 px-5 py-8 font-sans sm:px-8">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-sm text-label font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

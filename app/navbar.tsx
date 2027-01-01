import Link from "next/link";
import Logo from "./logo";
import NavLinks from "./nav-links";
import ProfileMenu from "./profile-menu";

export default function Navbar() {
  return (
    <header className="navbar sticky top-0 z-10 bg-background">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 font-sans sm:px-8">
        <Link
          href="/"
          aria-label="Shinro home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <Logo />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 sm:gap-5">
          <NavLinks />
          <ProfileMenu />
        </nav>
      </div>
    </header>
  );
}

import { Link } from "react-router";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="relative isolate z-10 flex h-800 items-center justify-between border-b border-neutral-600 max-md:has-[button[aria-expanded=true]]:before:absolute max-md:has-[button[aria-expanded=true]]:before:-inset-x-200 max-md:has-[button[aria-expanded=true]]:before:inset-y-0 max-md:has-[button[aria-expanded=true]]:before:-z-10 max-md:has-[button[aria-expanded=true]]:before:bg-neutral-800 md:h-1000">
      <Link
        to="/"
        className="flex h-800 items-center focus-visible:outline-green-200"
      >
        <img
          src="/assets/images/logo.svg"
          width="192"
          height="31"
          alt="DevHorizon 26 home"
        />
      </Link>
      <Navbar />
    </header>
  );
}

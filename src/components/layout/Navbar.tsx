import { NavLink, useLocation } from "react-router";
import { useEffect, useRef, useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/schedule", label: "Schedule" },
  { to: "/speakers", label: "Speakers" },
];

export default function Navbar() {
  const location = useLocation();
  return (
    <nav aria-label="Main">
      <MobileMenu key={location.key} />
      <div className="hidden md:block">
        <NavLinks />
      </div>
    </nav>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (menu.current && !event.composedPath().includes(menu.current))
        setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 48rem)");
    const reset = () => setOpen(false);
    document.addEventListener("pointerdown", closeOutside, true);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", reset);
    return () => {
      document.removeEventListener("pointerdown", closeOutside, true);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", reset);
    };
  }, [open]);

  return (
    <div
      ref={menu}
      className="md:hidden"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={trigger}
        aria-label="Main menu"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
        className="grid size-500 cursor-pointer place-items-center ring-1 ring-current ring-inset hover:shadow-[2px_2px_0_currentColor] focus-visible:text-green-200 focus-visible:shadow-[2px_2px_0_currentColor] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <img
          src={
            open
              ? "/assets/images/icon-cross.svg"
              : "/assets/images/icon-menu.svg"
          }
          alt=""
          width="20"
          height="20"
        />
      </button>
      <div
        id="mobile-navigation"
        hidden={!open}
        className="absolute inset-x-[-1rem] top-800 z-10 bg-neutral-800 px-200 pt-300 pb-500"
      >
        <NavLinks />
      </div>
    </div>
  );
}

function NavLinks() {
  return (
    <ul className="flex flex-col gap-200 md:flex-row">
      {links.map(({ to, label }) => (
        <li key={to}>
          <NavLink
            to={to}

            className="nav-link text-preset-6-medium flex h-500 items-center justify-center px-300"
          >
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

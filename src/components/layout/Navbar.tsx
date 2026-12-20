import { NavLink } from "react-router";
import { useEffect, useRef } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/schedule", label: "Schedule" },
  { to: "/speakers", label: "Speakers" },
];

export default function Navbar() {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const element = menu.current;
    if (!element) return;
    function closeOutside(event: Event) {
      if (element?.open && !event.composedPath().includes(element)) {
        element.open = false;
      }
    }
    const desktop = window.matchMedia("(min-width: 48rem)");
    function resetMenu() {
      if (element) element.open = false;
    }
    document.addEventListener("pointerdown", closeOutside, true);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", resetMenu);
    return () => {
      document.removeEventListener("pointerdown", closeOutside, true);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", resetMenu);
    };
  }, []);
  function closeMenu() {
    if (!menu.current?.open) return;
    menu.current.open = false;
    menu.current.querySelector("summary")?.focus();
  }
  return (
    <nav aria-label="Main">
      <details
        ref={menu}
        className="group md:hidden"
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenu();
        }}
      >
        <summary className="grid size-500 cursor-pointer list-none place-items-center ring-1 ring-current ring-inset hover:shadow-[2px_2px_0_currentColor] focus-visible:text-green-200 focus-visible:shadow-[2px_2px_0_currentColor] focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
          <span className="sr-only">Main menu</span>
          <img
            src="/assets/images/icon-menu.svg"
            alt=""
            width="20"
            height="20"
            className="group-open:hidden"
          />
          <img
            src="/assets/images/icon-cross.svg"
            alt=""
            width="20"
            height="20"
            className="hidden group-open:block"
          />
        </summary>
        <div className="absolute inset-x-[-1rem] top-800 z-10 bg-neutral-800 px-200 pt-300 pb-500">
          <NavLinks onNavigate={closeMenu} />
        </div>
      </details>
      <div className="hidden md:block">
        <NavLinks />
      </div>
    </nav>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul className="flex flex-col gap-200 md:flex-row">
      {links.map(({ to, label }) => (
        <li key={to}>
          <NavLink
            to={to}
            onClick={onNavigate}
            className="nav-link text-preset-6-medium flex h-500 items-center justify-center px-300"
          >
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

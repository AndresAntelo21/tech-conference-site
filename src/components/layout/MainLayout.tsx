import { useEntrance } from "@/hooks/useEntrance";
import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { prepare } from "@/utils/conference";
import type { Site } from "@/hooks/useConference";

const key = "devhorizon:saved";
function loadSaved(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(value)) return value.filter((v) => typeof v === "string");
  } catch {
    /* Storage can be disabled. */
  }
  return [];
}
export default function MainLayout() {
  const [data, setData] = useState<ReturnType<typeof prepare>>();
  const [failed, setFailed] = useState(false);
  const [saved, setSaved] = useState(loadSaved);
  const { pathname, hash } = useLocation();
  const entrance = useEntrance<HTMLElement>(data ? pathname : false);
  const previousPath = useRef(pathname);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/data.json", { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(prepare)
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(saved));
    } catch {
      /* Keep the in-memory selection. */
    }
  }, [saved]);
  useEffect(() => {
    if (!data) return;
    document.title =
      (pathname === "/"
        ? "Home"
        : pathname === "/schedule"
          ? "Schedule"
          : pathname === "/speakers"
            ? "Speakers"
            : "Page not found") +
      " | " +
      data.conference.name;
    const changed = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (!changed && !hash) return;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    } else {
      document.getElementById("content")?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, data]);
  function toggle(id: string) {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  }
  return (
    <div
      tabIndex={-1}
      id="top"
      className="mx-auto max-w-[1440px] px-200 md:px-250 lg:px-500"
    >
      <a className="sr-only focus:not-sr-only" href="#content">
        Skip to content
      </a>
      <Header />
      <main
        ref={entrance}
        tabIndex={-1}
        id="content"
        className="mt-400 md:mt-500"
      >
        {failed ? (
          <p role="alert">
            Could not load conference data.{" "}
            <button onClick={() => window.location.reload()}>Retry</button>
          </p>
        ) : data ? (
          <Outlet context={{ ...data, saved, toggle } satisfies Site} />
        ) : (
          <p role="status">Loading conferenceâ€¦</p>
        )}
      </main>
      {data && <Footer conference={data.conference} tracks={data.tracks} />}
    </div>
  );
}

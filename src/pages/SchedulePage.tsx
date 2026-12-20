import { useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { useConference } from "@/hooks/useConference";
import TalkCard from "@/components/schedule/TalkCard";
export default function SchedulePage() {
  const { sessions, tracks, saved } = useConference();
  const [params, setParams] = useSearchParams();
  const requestedDay = Number(params.get("day"));
  const day = [1, 2, 3].includes(requestedDay) ? requestedDay : 1;
  const active = params
    .getAll("track")
    .filter((id) => tracks.some((t) => t.id === id));
  const mine = params.has("saved");
  const savedFilter = useRef<HTMLButtonElement>(null);
  const [notice, setNotice] = useState("");
  const summary = [
    "Day " + day,
    ...tracks.filter((t) => active.includes(t.id)).map((t) => t.name),
    mine && "My Schedule",
  ]
    .filter(Boolean)
    .join(", ");
  function clearFilters() {
    setNotice("");
    setParams({});
  }
  const results = sessions.filter(
    (t) =>
      t.day === day &&
      (!active.length || active.includes(t.trackId)) &&
      (!mine || saved.includes(t.id)),
  );
  function update(key: string, value: string) {
    setNotice("");
    const next = new URLSearchParams(params);
    if (key === "day") next.set(key, value);
    else if (next.getAll(key).includes(value)) next.delete(key, value);
    else next.append(key, value);
    setParams(next, { preventScrollReset: true });
  }
  return (
    <section className="grid gap-300">
      <h1 className="text-preset-2 text-green-200">// Schedule</h1>
      <div aria-label="Schedule filters" role="group" className="filters">
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            aria-pressed={day === n}
            onClick={() => update("day", String(n))}
          >
            Day 0{n}
          </button>
        ))}
        <span aria-hidden="true" />
        {tracks.map((t) => (
          <button
            className="category"
            key={t.id}
            aria-pressed={active.includes(t.id)}
            onClick={() => update("track", t.id)}
          >
            {t.name === "Accessibility" ? "A11y" : t.name}
          </button>
        ))}
        <span aria-hidden="true" />
        <button
          ref={savedFilter}
          className="saved-filter"
          aria-pressed={mine}
          onClick={() => update("saved", "1")}
        >
          My Schedule
        </button>
        <button className="clear" onClick={clearFilters}>
          Clear
        </button>
      </div>
      <hr className="border-neutral-600" />

      <div className="sr-only" role="status" aria-atomic="true">
        {notice} {summary}. {results.length}{" "}
        {results.length === 1 ? "talk" : "talks"} found.
      </div>
      {results.length > 0 && (
        <ul className="grid gap-200" role="list">
          {results.map((t, index) => (
            <li key={t.id}>
              <TalkCard
                talk={t}
                onBookmark={(message) => {
                  setNotice(message);
                  if (mine) {
                    const neighbor = results[index + 1] ?? results[index - 1];
                    if (neighbor)
                      document
                        .getElementById(neighbor.id)
                        ?.querySelector<HTMLButtonElement>(".bookmark")
                        ?.focus();
                    else savedFilter.current?.focus();
                  }
                }}
              />
            </li>
          ))}
        </ul>
      )}
      {!results.length && (
        <p className="py-500">
          No talks match these filters.{" "}
          <button
            className="text-green-200 underline"
            onClick={() => {
              clearFilters();
              savedFilter.current?.focus();
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </section>
  );
}

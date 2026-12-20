import type { Conference, ConferenceData } from "@/types/conference";
export function prepare(data: ConferenceData) {
  const sessions = data.talks.map((t) => {
    const speaker = data.speakers.find((s) => s.id === t.speakerId);
    const track = data.tracks.find((s) => s.id === t.trackId);
    if (!speaker || !track) throw Error("Invalid session");
    return { ...t, speaker, track };
  });
  return {
    ...data,
    sessions,
    tracks: data.tracks.filter((t) => t.name !== "Keynote"),
  };
}
export function dates(c: Conference) {
  const start = new Date(c.startDate + "T12:00:00");
  const end = new Date(c.endDate + "T12:00:00");
  return (
    start.toLocaleDateString("en-US", { month: "short", day: "numeric" }) +
    "–" +
    end.getDate() +
    ", " +
    end.getFullYear()
  );
}
export function scheduleUrl(id: string) {
  return "/schedule?day=1&track=" + encodeURIComponent(id);
}

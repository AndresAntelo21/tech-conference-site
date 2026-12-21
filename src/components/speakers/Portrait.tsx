import type { Session } from "@/types/conference";
export function Portrait({ talk }: { talk: Session }) {
  return (
    <span className="portrait" style={{ backgroundColor: talk.track.color }}>
      <img loading="lazy" src={talk.speaker.avatar} alt="" />
    </span>
  );
}

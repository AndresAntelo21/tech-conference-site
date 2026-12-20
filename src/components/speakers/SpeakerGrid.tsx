import { Link } from "react-router";
import { useConference } from "@/hooks/useConference";
import type { Session } from "@/types/conference";
export function Portrait({ talk }: { talk: Session }) {
  return (
    <span className="portrait" style={{ backgroundColor: talk.track.color }}>
      <img loading="lazy" src={talk.speaker.avatar} alt="" />
    </span>
  );
}
export default function SpeakerGrid({
  onSelect,
}: {
  onSelect?: (talk: Session) => void;
}) {
  const { speakers, sessions } = useConference();
  return (
    <ul className="card-grid">
      {speakers
        .filter((s) => onSelect || s.featured)
        .map((s) => {
          const talk = sessions.find((t) => t.speakerId === s.id);
          if (!talk) return null;
          const content = (
            <>
              <Portrait talk={talk} />
              <span className="speaker-info">
                <span className="text-preset-3">{s.name}</span>
                <span className="text-preset-6 mt-050 uppercase!">
                  {s.role} @{s.company}
                </span>
                <span className="speaker-title text-preset-6-medium">
                  {talk.title}
                </span>
              </span>
            </>
          );
          return (
            <li key={s.id}>
              {onSelect ? (
                <button
                  aria-haspopup="dialog"
                  className="speaker-card"
                  onClick={() => onSelect(talk)}
                >
                  {content}
                </button>
              ) : (
                <Link className="speaker-card" to="/speakers">
                  {content}
                </Link>
              )}
            </li>
          );
        })}
    </ul>
  );
}

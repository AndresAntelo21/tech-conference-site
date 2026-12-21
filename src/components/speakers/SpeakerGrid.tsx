import { useState } from "react";
import { Portrait } from "./Portrait";
import SpeakerModal from "./SpeakerModal";
import { useConference } from "@/hooks/useConference";
import type { Session } from "@/types/conference";
export default function SpeakerGrid({
  featuredOnly = false,
}: {
  featuredOnly?: boolean;
}) {
  const [selected, setSelected] = useState<Session | null>(null);
  const { speakers, sessions } = useConference();
  return (
    <>
      <ul className="card-grid">
        {speakers
          .filter((s) => !featuredOnly || s.featured)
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
                <button
                  aria-haspopup="dialog"
                  className="speaker-card"
                  onClick={() => setSelected(talk)}
                >
                  {content}
                </button>
              </li>
            );
          })}
      </ul>
      {selected && (
        <SpeakerModal talk={selected} close={() => setSelected(null)} />
      )}
    </>
  );
}

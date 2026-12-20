import { useLayoutEffect, useRef, useState } from "react";
import type { Session } from "@/types/conference";
import SpeakerGrid, { Portrait } from "@/components/speakers/SpeakerGrid";
import TalkCard from "@/components/schedule/TalkCard";
function SpeakerModal({ talk, close }: { talk: Session; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const s = talk.speaker;
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="speaker-name"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="speaker-modal">
        <button
          autoFocus
          aria-label="Close speaker details"
          className="close-modal"
          onClick={close}
        >
          <img src="/assets/images/icon-cross.svg" alt="" />
        </button>
        <div className="profile">
          <Portrait talk={talk} />
          <div>
            <h2 id="speaker-name" className="text-preset-3">
              {s.name}
            </h2>
            <p className="mt-050 uppercase">
              {s.role} @{s.company}
            </p>
          </div>
        </div>
        <p className="border-y border-neutral-600 py-200 md:py-250">{s.bio}</p>
        <h3 className="section-title">// Talk</h3>
        <TalkCard talk={talk} compact />
      </div>
    </dialog>
  );
}
export default function SpeakersPage() {
  const [selected, setSelected] = useState<Session | null>(null);
  return (
    <section className="speakers-page grid gap-300">
      <h1 className="text-preset-2-mobile md:text-preset-2-tablet lg:text-preset-2 text-green-200">
        // Speakers
      </h1>
      <hr className="border-neutral-600" />
      <SpeakerGrid onSelect={setSelected} />
      {selected && (
        <SpeakerModal talk={selected} close={() => setSelected(null)} />
      )}
    </section>
  );
}

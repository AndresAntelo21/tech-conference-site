import { useEntrance } from "@/hooks/useEntrance";
import { useState } from "react";
import { useConference } from "@/hooks/useConference";
import type { Session } from "@/types/conference";
export default function TalkCard({
  talk: t,
  highlight = false,
  compact = false,
  onBookmark,
}: {
  talk: Session;
  highlight?: boolean;
  compact?: boolean;
  onBookmark?: (message: string) => void;
}) {
  const { saved, toggle } = useConference();
  const [open, setOpen] = useState(false);
  const Heading = highlight ? "h3" : compact ? "h4" : "h2";
  const [notice, setNotice] = useState("");
  const details = useEntrance<HTMLDivElement>(open, 5);
  const ticketId = compact ? "modal-" + t.id : t.id;
  const selected = saved.includes(t.id);
  return (
    <article
      id={ticketId}
      tabIndex={-1}
      aria-labelledby={ticketId + "-title"}
      className="ticket"
      style={{ backgroundColor: t.track.color }}
    >
      <div className="ticket-track text-preset-6-medium">{t.track.name}</div>
      <div className="ticket-body">
        <Heading
          id={ticketId + "-title"}
          className="text-preset-2-mobile md:text-preset-2-tablet lg:text-preset-2"
        >
          {t.title}
        </Heading>
        <p className="text-preset-5 mt-100">
          {t.speaker.name} <span aria-hidden="true">//</span>{" "}
          {t.speaker.company}
        </p>
        {!compact && (
          <button
            className="details-button text-preset-7"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <img
              src={
                open
                  ? "/assets/images/icon-minus.svg"
                  : "/assets/images/icon-plus.svg"
              }
              alt=""
              width="16"
              height="16"
            />
            {open ? "Hide" : "Show"} details
            <span className="sr-only"> for {t.title}</span>
          </button>
        )}
        {open && (
          <div ref={details} className="mt-200 space-y-150 text-sm">
            <p>{t.description}</p>
            <p>
              <strong>Location:</strong> {t.location}
            </p>
          </div>
        )}
      </div>
      <div className="ticket-stub">
        <div>
          <div className="text-preset-4">{t.startTime}</div>
          <div className="text-preset-7">{t.endTime}</div>
        </div>
        <img
          className="barcode"
          src="/assets/images/pattern-barcode.svg"
          alt=""
        />
        {highlight ? (
          <span className="text-preset-7">Day {t.day}</span>
        ) : (
          <button
            className="bookmark"
            aria-pressed={selected}
            aria-label={
              selected
                ? `Remove ${t.title} from My Schedule`
                : `Save ${t.title} to My Schedule`
            }
            onClick={() => {
              (onBookmark ?? setNotice)(
                t.title +
                  (selected
                    ? " removed from My Schedule."
                    : " saved to My Schedule."),
              );
              toggle(t.id);
            }}
          >
            <img
              src={
                selected
                  ? "/assets/images/icon-star-filled.svg"
                  : "/assets/images/icon-star-empty.svg"
              }
              alt=""
            />
          </button>
        )}
      </div>
      {compact && (
        <span role="status" className="sr-only">
          {notice}
        </span>
      )}
    </article>
  );
}

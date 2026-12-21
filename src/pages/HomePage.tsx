import { Link } from "react-router";
import { useConference } from "@/hooks/useConference";
import { dates, scheduleUrl } from "@/utils/conference";
import SpeakerGrid from "@/components/speakers/SpeakerGrid";
import TalkCard from "@/components/schedule/TalkCard";
function Action({ to, label }: { to: string; label: string }) {
  return (
    <Link className="action text-preset-5-bold" to={to}>
      {label}
      <img src="/assets/images/icon-arrow-right.svg" alt="" />
    </Link>
  );
}
export default function HomePage() {
  const { conference: c, tracks, sessions } = useConference();
  const keynote = sessions.find((t) => t.track.name === "Keynote");
  const date = new Date(c.startDate + "T12:00:00");
  return (
    <div className="home grid gap-[45px] lg:pt-300">
      <div className="hero-grid">
        <section className="hero">
          <h1 className="text-preset-1-mobile md:text-preset-1">{c.tagline}</h1>
          <div className="text-preset-6-medium flex flex-wrap justify-between border-t pt-200">
            <span>{dates(c)}</span>
            <span>
              {c.location.venue}, {c.location.cityAbbreviation}
            </span>
          </div>
        </section>
        {keynote && (
          <section
            className="keynote"
            style={{ backgroundColor: keynote.track.color }}
          >
            <img
              className="keynote-photo"
              src={keynote.speaker.avatar}
              alt=""
            />
            <div className="keynote-copy">
              <div>
                <h2 className="text-preset-6-medium">// Featured Keynote</h2>
                <h3 className="text-preset-2 mt-200">{keynote.speaker.name}</h3>
                <p className="mt-100">
                  {keynote.speaker.role} @{keynote.speaker.company}
                </p>
              </div>
              <div>
                <p className="text-preset-5-bold">{keynote.title}</p>
                <p className="mt-100">
                  {date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  / {keynote.startTime} / {keynote.location}
                </p>
              </div>
              <Action to={"/schedule#" + keynote.id} label="View talk" />
            </div>
          </section>
        )}
      </div>
      <section>
        <h2 className="section-title">// Tracks</h2>
        <div className="card-grid tracks">
          {tracks.map((t) => (
            <Link className="track" to={scheduleUrl(t.id)} key={t.id}>
              <h3 className="text-preset-3" style={{ color: t.color }}>
                {t.name}
              </h3>
              <p className="mt-075 max-w-[27ch] uppercase">{t.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section>
        <h2 className="section-title">// Featured_speakers</h2>
        <SpeakerGrid featuredOnly />
        <Action to="/speakers" label="View all speakers" />
      </section>
      <section>
        <h2 className="section-title">// Schedule_highlights</h2>
        <ul role="list" className="grid gap-200">
          {sessions
            .filter((t) => t.highlighted)
            .map((t) => (
              <li key={t.id}>
                <TalkCard talk={t} highlight />
              </li>
            ))}
        </ul>
        <Action to="/schedule" label="View full schedule" />
      </section>
    </div>
  );
}

import { Link } from "react-router";
import type { Conference, Track } from "@/types/conference";
import { dates, scheduleUrl } from "@/utils/conference";
export default function Footer({
  conference: c,
  tracks,
}: {
  conference: Conference;
  tracks: Track[];
}) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link to="/">
            <img
              src="/assets/images/logo.svg"
              alt={c.name}
              width="192"
              height="31"
            />
          </Link>
          <p className="mt-200">
            A three-day conference for engineers who build the interfaces humans
            use every day.
          </p>
        </div>
        <div className="footer-links">
          <nav aria-label="Footer">
            <h2>// Navigate</h2>
            <Link to="/">Home</Link>
            <Link to="/schedule">Schedule</Link>
            <Link to="/speakers">Speakers</Link>
          </nav>
          <nav aria-label="Tracks">
            <h2>// Tracks</h2>
            {tracks.map((t) => (
              <Link key={t.id} to={scheduleUrl(t.id)}>
                {t.name}
              </Link>
            ))}
          </nav>
          <div>
            <h2>// Venue</h2>
            {c.location.venue}
            <br />
            {c.location.city}, {c.location.state}
            <br />
            {dates(c)}
          </div>
        </div>
      </div>
      <div className="footer-bottom text-preset-7">
        <span>
          © {c.startDate.slice(0, 4)} DevHorizon. All rights reserved.
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

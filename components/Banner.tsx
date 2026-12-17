import Link from "next/link";
import Clock from "./Clock";

interface Props {
  tagline: string;
  /** Date and session chips (board pages only). */
  chips?: { date?: string; focus?: string };
  /** Show the "← All blocks" link back to the landing page. */
  backLink?: boolean;
}

export default function Banner({ tagline, chips, backLink }: Props) {
  return (
    <div className="banner">
      <div className="brand">
        <div>
          <div className="wordmark">
            <b>SPRINZ</b> Run Club
          </div>
          <div className="tagline">{tagline}</div>
        </div>
      </div>

      <div className="banner-right">
        {backLink && (
          <Link href="/" className="chip back-link">
            <b>←</b>
            <small>All blocks</small>
          </Link>
        )}
        {chips && (
          <>
            <div className="chip">
              <b>{chips.date || "—"}</b>
              <small>Date</small>
            </div>
            <div className="chip">
              <b>{chips.focus || "—"}</b>
              <small>Session</small>
            </div>
          </>
        )}
        <Clock />
      </div>
    </div>
  );
}

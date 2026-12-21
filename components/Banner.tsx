import Link from "next/link";
import Clock from "./Clock";

interface Props {
  tagline: string;
  /** Session chip (board pages only). */
  chips?: { focus?: string };
  /** Show the "← All blocks" link back to the landing page. */
  backLink?: boolean;
  /** Where the "Gym Accessories" link goes (landing page only). */
  gymLink?: string;
}

export default function Banner({ tagline, chips, backLink, gymLink }: Props) {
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
        {gymLink && (
          <Link href={gymLink} className="chip back-link">
            <b>Gym</b>
            <small>Accessories →</small>
          </Link>
        )}
        {chips && (
          <div className="chip">
            <b>{chips.focus || "—"}</b>
            <small>Session</small>
          </div>
        )}
        <Clock />
      </div>
    </div>
  );
}

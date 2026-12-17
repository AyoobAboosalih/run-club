import type { Session } from "@/data/types";

interface Props {
  session: Session;
  active: boolean;
  onPlayVideo: (id: string) => void;
}

/** One tab's content: columns → numbered blocks → exercise tables. */
export default function SessionPanel({ session, active, onPlayVideo }: Props) {
  const cls = ["day", session.layout, active && "active"].filter(Boolean).join(" ");

  return (
    <div className={cls} data-day={session.id} role="tabpanel" hidden={!active}>
      {session.columns.map((col, ci) => (
        <section className="col" key={ci}>
          <div className="col-head">
            <h2>{col.title}</h2>
            <em>{col.subtitle}</em>
          </div>
          <div className="blocks">
            {col.blocks.map((block, bi) => (
              <div className="block" key={bi}>
                <div className="block-tag">
                  <span className="num">{bi + 1}</span>
                  <h3>{block.title}</h3>
                  {block.rest && (
                    <span className="rest">
                      <span className="dot"></span>
                      <span className="rt">{block.rest}</span>
                    </span>
                  )}
                </div>
                <table>
                  <thead>
                    <tr>
                      {block.columns.map((h, hi) => (
                        <th key={hi}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.video ? (
                          <td
                            className="ex-video"
                            role="button"
                            tabIndex={0}
                            onClick={() => onPlayVideo(row.video!)}
                            onKeyDown={(e) => e.key === "Enter" && onPlayVideo(row.video!)}
                          >
                            {row.name}
                          </td>
                        ) : (
                          <td>{row.name}</td>
                        )}
                        <td className="dose">{row.dose}</td>
                        <td className="wt">{row.weight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

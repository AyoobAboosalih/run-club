import type { Session } from "@/data/types";
import ExerciseBlockView from "./ExerciseBlockView";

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
              <ExerciseBlockView key={bi} block={block} number={bi + 1} onPlayVideo={onPlayVideo} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

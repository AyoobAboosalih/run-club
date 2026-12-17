"use client";

import { useState } from "react";
import type { ExerciseBlock } from "@/data/types";

interface Props {
  block: ExerciseBlock;
  number: number;
  onPlayVideo: (id: string) => void;
}

/**
 * One numbered block (header + exercise table).
 * On phones (≤ 900px wide) it starts collapsed and the header toggles it; on wider
 * screens the CSS ignores the collapsed state and the table is always shown.
 */
export default function ExerciseBlockView({ block, number, onPlayVideo }: Props) {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((o) => !o);
  const count = block.rows.length;

  return (
    <div className={open ? "block" : "block collapsed"}>
      <div
        className="block-tag"
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
      >
        <span className="num">{number}</span>
        <h3>{block.title}</h3>
        <span className="block-count">
          {count} {count === 1 ? "exercise" : "exercises"}
        </span>
        {block.rest && (
          <span className="rest">
            <span className="dot"></span>
            <span className="rt">{block.rest}</span>
          </span>
        )}
        <span className="block-chev" aria-hidden="true" />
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
  );
}

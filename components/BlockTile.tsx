import Link from "next/link";
import type { Block } from "@/data/types";

export default function BlockTile({ block, current }: { block: Block; current: boolean }) {
  return (
    <Link
      href={`/blocks/${block.slug}/`}
      className={current ? "block-tile current" : "block-tile"}
      aria-current={current ? "true" : undefined}
    >
      {current && <span className="block-tile-badge">Current</span>}
      <span className="block-tile-label">Block</span>
      <span className="block-tile-num">{block.number}</span>
      <span className="block-tile-name">{block.name}</span>
    </Link>
  );
}

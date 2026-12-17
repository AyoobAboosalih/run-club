import type { Block } from "./types";
import { block1 } from "./blocks/block-1";
import { block2 } from "./blocks/block-2";

/** Every training block, in the order the tiles appear on the landing page. */
export const blocks: Block[] = [block1, block2];

/** The block highlighted on the landing page. Change this when a new block starts. */
export const currentBlock = "block-2";

export const getBlock = (slug: string) => blocks.find((b) => b.slug === slug);

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Board from "@/components/Board";
import { blocks, getBlock } from "@/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return blocks.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const block = getBlock((await params).slug);
  return { title: block ? `SPRINZ Run Club · Block ${block.number}` : "SPRINZ Run Club" };
}

export default async function BlockPage({ params }: { params: Promise<{ slug: string }> }) {
  const block = getBlock((await params).slug);
  if (!block) notFound();
  return <Board block={block} />;
}

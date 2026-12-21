import Banner from "@/components/Banner";
import BlockTile from "@/components/BlockTile";
import Footer from "@/components/Footer";
import { blocks, currentBlock } from "@/data";

export default function Home() {
  return (
    <>
      <Banner tagline="Training Blocks" gymLink={`/blocks/${currentBlock}/#gym`} />
      <main>
        <div className="block-grid">
          {blocks.map((b) => (
            <BlockTile key={b.slug} block={b} current={b.slug === currentBlock} />
          ))}
        </div>
      </main>
      <Footer note="Choose a training block" />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPlayer, players } from "@/content/site";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PlayerView } from "@/components/PlayerView";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return players.map((player) => ({ slug: player.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const player = getPlayer(slug);
  if (!player) return {};
  return {
    title: player.name,
    description: `${player.name}, ${player.heightCm} cm, ${player.hometown}. Australian men #${player.rankings.australianMen}, world #${player.rankings.mensWorld}. ${player.summary}`,
  };
}

export default async function PlayerPage({ params }: Props) {
  const { slug } = await params;
  const player = getPlayer(slug);
  if (!player) notFound();

  return (
    <>
      <Header />
      <main className="section" id="top">
        <div className="wrap">
          <p className="back-row">
            <a className="btn btn-line back-btn" href="/roster/">
              <span aria-hidden="true">←</span> Back to the four
            </a>
          </p>
          <PlayerView player={player} />
        </div>
      </main>
      <Footer />
    </>
  );
}

import { brand, players, siteUrl, worldCup } from "@/content/site";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ExplainerCta } from "@/components/ExplainerCta";
import { Plan } from "@/components/Plan";
import { RosterTeaser } from "@/components/RosterTeaser";
import { WashUp } from "@/components/WashUp";
import { Jersey, Malaysia, Partner } from "@/components/Story";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SportsTeam",
  name: brand.name,
  sport: "3x3 basketball",
  url: siteUrl,
  description: brand.positioning,
  athlete: players.map((player) => ({
    "@type": "Person",
    name: player.officialName,
    url: `${siteUrl}/players/${player.slug}/`,
    nationality: "Australia",
  })),
  award: `${worldCup.result}, ${worldCup.event}`,
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ExplainerCta />
        <RosterTeaser />
        <WashUp />
        <Jersey />
        <Plan />
        <Malaysia />
        <Partner />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}

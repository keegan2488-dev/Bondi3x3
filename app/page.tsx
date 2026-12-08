import { brand, players, siteUrl, worldCup } from "@/content/site";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Circuit } from "@/components/Circuit";
import { Road } from "@/components/Road";
import { Season } from "@/components/Season";
import { Achieved, Growth, Jersey, Malaysia, Partner, What } from "@/components/Story";
import { Team } from "@/components/Team";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SportsTeam",
  name: brand.name,
  sport: "3x3 basketball",
  url: siteUrl,
  description: "Australia's four highest-ranked men. One coast-to-court mission.",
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
        <Achieved />
        <Team />
        <What />
        <Growth />
        <Jersey />
        <Circuit />
        <Season />
        <Road />
        <Malaysia />
        <Partner />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}

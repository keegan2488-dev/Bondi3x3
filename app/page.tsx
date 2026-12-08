import { brand, players, siteUrl, worldCup } from "@/content/site";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Circuit } from "@/components/Circuit";
import { Road } from "@/components/Road";
import { Season } from "@/components/Season";
import { Growth, Jersey, Malaysia, Partner } from "@/components/Story";
import { Team } from "@/components/Team";
import { Plan } from "@/components/Plan";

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
        <Team />
        <Growth />
        <Jersey />
        <Circuit />
        <Season />
        <Road />
        <Malaysia />
        <Plan />
        <Partner />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}

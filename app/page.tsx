import { players, siteUrl, worldCup } from "@/content/site";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Achieved, Malaysia, Opportunity, Partner, Rankings, Roadmap, Sources, What } from "@/components/Story";
import { Team } from "@/components/Team";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SportsTeam",
  name: "BONDI 3x3",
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
        <What />
        <Opportunity />
        <Team />
        <Rankings />
        <Achieved />
        <Malaysia />
        <Roadmap />
        <Partner />
        <Sources />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}

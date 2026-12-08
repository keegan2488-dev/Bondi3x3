import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Wuhan } from "@/components/Story";
import { Team } from "@/components/Team";

export const metadata: Metadata = {
  title: "The four",
  description: "Griffin Biwer, Will Mahoney, Keegan Phillips and Devan Craig: Australia's four highest-ranked 3x3 men, and the U23 World Cup bronze in Wuhan.",
};

export default function RosterPage() {
  return (
    <>
      <Header />
      <main id="top">
        <Team />
        <Wuhan />
      </main>
      <Footer />
    </>
  );
}

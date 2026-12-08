import type { Metadata } from "next";
import { Circuit } from "@/components/Circuit";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Season } from "@/components/Season";
import { Growth } from "@/components/Story";

export const metadata: Metadata = {
  title: "3x3",
  description: "What 3x3 basketball is: a young, fast-growing Olympic sport, the FIBA 3x3 Pro Circuit, and the season calendar.",
};

export default function ThreeByThreePage() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="section page-intro" aria-labelledby="intro-title">
          <div className="wrap">
            <p className="eyebrow">The sport</p>
            <h1 className="display" id="intro-title">
              3x3, explained.
            </h1>
            <p className="lede">Three players a side, one hoop, ten minutes or first to 21. Here is how big the game is, how the pro circuit works, and where it is played.</p>
          </div>
        </section>
        <Growth />
        <Circuit />
        <Season />
      </main>
      <Footer />
    </>
  );
}

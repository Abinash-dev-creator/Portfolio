import fs from "node:fs";
import path from "node:path";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { WhyChina } from "@/components/sections/WhyChina";
import { Budget } from "@/components/sections/Budget";
import { Packages } from "@/components/sections/Packages";
import { PartnerBenefits } from "@/components/sections/PartnerBenefits";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  const hasPortrait = fs.existsSync(
    path.join(process.cwd(), "public", "portrait.jpg")
  );

  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero hasPortrait={hasPortrait} />
        <Journey />
        <Projects />
        <Achievements />
        <WhyChina />
        <Budget />
        <Packages />
        <PartnerBenefits />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { PainSection } from "@/components/sections/PainSection";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Process } from "@/components/sections/Process";
import { Story } from "@/components/sections/Story";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex flex-col w-full">
        <Hero />
        <PainSection />
        <CaseStudies />
        <Process />
        <Story />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Services } from "@/components/site/Services";
import { GeoDeepDive } from "@/components/site/GeoDeepDive";
import { AiDeepDive } from "@/components/site/AiDeepDive";
import { SoftwareDeepDive } from "@/components/site/SoftwareDeepDive";
import { Work } from "@/components/site/Work";
import { WhyAvinya } from "@/components/site/WhyAvinya";
import { Consultation } from "@/components/site/Consultation";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <GeoDeepDive />
        <AiDeepDive />
        <SoftwareDeepDive />
        <Work />
        <WhyAvinya />
        <Consultation />
      </main>
      <Footer />
    </>
  );
}

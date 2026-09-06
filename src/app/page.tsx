import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { WhyPurbachalNow } from "@/components/sections/WhyPurbachalNow";
import { ProjectDetails } from "@/components/sections/ProjectDetails";
import { VirtualTour } from "@/components/sections/VirtualTour";
import { Ownership } from "@/components/sections/Ownership";
import { Company } from "@/components/sections/Company";
import { FAQ } from "@/components/sections/FAQ";
import { Booking } from "@/components/sections/Booking";
import { ContactMap } from "@/components/sections/ContactMap";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <WhyChooseUs />
        <WhyPurbachalNow />
        <ProjectDetails />
        <VirtualTour />
        <Ownership />
        <Company />
        <FAQ />
        <Booking />
        <ContactMap />
      </main>
      <Footer />
    </>
  );
}

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProjectDetails } from "@/components/sections/ProjectDetails";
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
        <ProjectDetails />
        <Company />
        <FAQ />
        <Booking />
        <ContactMap />
      </main>
      <Footer />
    </>
  );
}

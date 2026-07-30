import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Companies from "@/components/sections/Companies";
import Services from "@/components/sections/Services";
import FeaturedWork from "@/components/sections/FeaturedWork";
import Showreel from "@/components/sections/Showreel";
import Software from "@/components/sections/Software";
import Expertise from "@/components/sections/Expertise";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Companies />
      <About />
      <Services />
      <FeaturedWork />
      <Showreel />
      <Software />
      <Expertise />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}

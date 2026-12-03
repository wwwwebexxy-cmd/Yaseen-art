import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import StickyFeatures from "../components/StickyFeatures";
import Contact from "../components/Contact";
import ScrollMarquee from "../components/ScrollMarquee";
import WorldGlobe from "../components/WorldGlobe";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      
      {/* Scroll Marquee Section */}
      <ScrollMarquee />
      
      <Services />
      <WhyChooseUs />
      
      <StickyFeatures />
      <Contact />
      <WorldGlobe />
    </main>
  );
}


import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Programs from "@/components/Programs";
import Motivation from "@/components/Motivation";
import Gallery from "@/components/Gallery";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <Programs />
      <Motivation />
      <Gallery />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}

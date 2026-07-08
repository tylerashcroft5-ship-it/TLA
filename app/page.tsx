import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Products from "@/components/Products";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative" }}>
      <Nav />
      <Hero />
      <Marquee />
      <Products />
      <Work />
      <Contact />
      <Footer />
    </div>
  );
}

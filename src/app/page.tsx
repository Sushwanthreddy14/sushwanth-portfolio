import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Writing } from "@/components/Writing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { HashScroll } from "@/components/HashScroll";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <HashScroll />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Projects />
        <About />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

import Contact from "@/components/contact";
import Hero from "@/components/hero";
import { About, Experience, Projects, Skills } from "@/components/sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <Experience />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}

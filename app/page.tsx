import Background from "@/components/Background";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { ScrollTraces } from "@/components/ScrollTraces";
import { Spotlight } from "@/components/Spotlight";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-indigo-500/30">
      <Background />
      <ScrollTraces />
      <Spotlight />

      <div className="relative z-10 px-6 md:px-12">
        <div id="home">
          <Hero />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <Contact />

        {/* Footer */}
        <section className="py-10 text-center text-zinc-600 text-sm">
          <p>© 2024 Sharma Rudransh. All rights reserved.</p>
        </section>
      </div>
    </main>
  );
}

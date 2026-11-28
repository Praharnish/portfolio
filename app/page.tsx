import Experience from "@/components/experience";
import  Navbar  from "@/components/navbar";
import About from "@/components/about";
import Career from "@/components/career";
import Hero from "@/components/hero";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Goals from "@/components/goals";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-7xl px-6 pb-24 md:px-10 lg:px-16">
        <Navbar />

        <Hero />

        <About />

        <Career />

        <Experience />

        <Skills />

        <Projects />

        <Goals />

        <Contact />

      </main>

      <Footer />
    </div>
  );
}
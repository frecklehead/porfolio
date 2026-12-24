import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";

export default function Home() {
    return (
        <main className="relative selection:bg-mint/30">
            <Cursor />
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Contact />
        </main>
    );
}

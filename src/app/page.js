import SmoothScroll from "@/components/site/SmoothScroll";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Lately from "@/components/site/Lately";
import Research from "@/components/site/Research";
import AiPath from "@/components/site/AiPath";
import Projects from "@/components/site/Projects";
import Skills from "@/components/site/Skills";
import Work from "@/components/site/Work";
import Journey from "@/components/site/Journey";
import Recognition from "@/components/site/Recognition";
import Blog from "@/components/site/Blog";
import Contact from "@/components/site/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <Nav />
      <main>
        <Hero />
        <Lately />
        <Research />
        <AiPath />
        <Projects />
        <Skills />
        <Work />
        <Journey />
        <Recognition />
        <Blog />
      </main>
      <Contact />
    </SmoothScroll>
  );
}

import Hero from "./hero/page";
import Projects from "./projects/page";
import Skills from "./skills/page";
import Blog from "./blog/page";
import Achievements from "./achievements/page";
import Volunteering from "./volunteering/page";
import About from "./about/page";
import Contact from "./contact/page";

export default function Home() {
  return (
    <div className="relative bg-gradient-to-b from-[#f5fcf7] via-[#eaf7ef] to-[#ddf1e5] text-[#1f3d30]">
      <Hero />
      <Projects />
      <Skills />
      <Blog />
      <Achievements />
      <Volunteering />
      <About />
      <Contact />
    </div>
  );
}

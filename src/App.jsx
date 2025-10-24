
import Hero from "./Hero";
import About from "./About";
import Skills from "./skills";
import Projects from "./projects";
import Contact from "./contact";
import Navbar from "./navbar";

export default function App() {
  return (
    <div>
      {/* <Navbar />
      <Skills />
      <Projects />
      <Contact /> */}
      <Navbar />
      <Hero />
      <About />
      <Skills />
          <Projects />
          <Contact/>


    </div>
  );
}
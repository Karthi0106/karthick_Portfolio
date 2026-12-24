import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="min-h-screen bg-[#070B18]">
      <Navbar />

      <main>
        <Hero />
        <About/>
        <Skills/>
        <Projects />
        <Contact/>
      </main>
    </div>
  );
}

export default App;

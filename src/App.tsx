
import Navbar from "./components/navigation/Navbar";
import IntroAnimation from "./animations/IntroAnimation";

import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Education from "./sections/Education/Education";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Experience from "./sections/Experience/Experience";
import Achievements from "./sections/Achievements/Achievements";
import OpenSource from "./sections/OpenSource/OpenSource";
import Contact from "./sections/Contact/Contact";
import Footer from "./sections/Footer/Footer";

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-[#F3EDE6]">
      {/* Intro Animation */}
      <IntroAnimation />

      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <OpenSource />
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}

export default App;

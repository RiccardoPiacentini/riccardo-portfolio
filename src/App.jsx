
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import Projects from "./sections/Projects.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";

import "./App.css";

function App() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("portfolio-language") || "EN";
  });

  useEffect(() => {
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  return (
    <>
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
      />

      <main>
        <Hero language={language} />
        <Projects language={language} />
        <About language={language} />
        <Skills language={language} />
        <Contact language={language} />
      </main>

      <Footer language={language}/>
    </>
  );
}

export default App;

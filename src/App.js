// src/App.js

import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';
import About from './components/About';
import Project from './components/Project'; 
import Hero from './components/Hero';
import Skills from "./components/Skills";
import Experience from './components/Experience';
import ResumeButton from "./components/ResumeButton";
import ScrollToTop from "./components/ScrollToTop";
import SkillsProgress from "./components/SkillsProgress";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      {/* 🟡 Wrapper for dark mode activation */}
      <div className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white min-h-screen transition-all">

        {/* 🟢 Pass toggle props to Navbar */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <Hero />
        <ResumeButton/>

        <div className="pt-20">
          <section id="home" className="text-center py-10">
            <h1 className="text-4xl font-bold text-blue-700 dark:text-yellow-400">
              Welcome to My Portfolio
            </h1>
          </section>

          <About />
          <SkillsProgress/>
          <Skills/>
          <Experience/>
          <Project />

          <section id="contact">
            <ContactForm />
          </section>
        </div>

        <Footer />
        <ScrollToTop/>

      </div>
    </div>
  );
}

export default App;

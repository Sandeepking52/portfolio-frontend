// src/components/Hero.jsx
import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { FaReact, FaNodeJs, FaGithub } from "react-icons/fa";
import { SiSpringboot, SiMongodb, SiTailwindcss } from "react-icons/si";

const TechIcon = ({ icon, name }) => (
  <div className="bg-white bg-opacity-10 backdrop-blur-sm p-3 rounded-lg border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300 text-white flex flex-col items-center">
    <span className="text-2xl">{icon}</span>
    <span className="text-xs mt-1 text-gray-300">{name}</span>
  </div>
);

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex flex-col justify-center items-center text-center relative overflow-hidden px-4"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/sandyhero.jpg")',
        }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-900/85 to-pink-800/80"></div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-yellow-300 rounded-full opacity-40 animate-ping"></div>
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-blue-300 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-purple-300 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/2 w-1 h-1 bg-pink-300 rounded-full opacity-40 animate-ping"></div>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 rounded-full px-4 py-2 text-sm text-gray-200">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Available for new opportunities</span>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent px-4">
          Hi, I'm Sandeep Upadhyay
        </h1>

        <h2 className="text-lg sm:text-xl md:text-2xl text-white mb-4 sm:mb-6 font-medium px-4">
          I am a{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-bold">
            <Typewriter
              words={["Full Stack Developer", "React.js Expert", "Spring Boot Developer", "MongoDB Atlas User"]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </h2>

        <p className="text-base sm:text-lg text-gray-200 max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed px-4">
          I build modern, scalable, and responsive web applications using the latest technologies.
          Passionate about creating digital experiences that make a difference.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 mb-8 sm:mb-12">
          <a
            href="#projects"
            className="w-full sm:w-auto group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>View Projects</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto group bg-white bg-opacity-10 backdrop-blur-sm border-2 border-white border-opacity-30 text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>Contact Me</span>
            <svg className="w-4 h-4 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </div>

        {/* Tech Stack with React Icons */}
        <div className="mb-8 sm:mb-12 px-4">
          <p className="text-gray-300 text-sm mb-4">Technologies I work with</p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <TechIcon icon={<FaReact />} name="React.js" />
            <TechIcon icon={<FaNodeJs />} name="Node.js" />
            <TechIcon icon={<SiSpringboot />} name="Spring Boot" />
            <TechIcon icon={<SiMongodb />} name="MongoDB" />
            <TechIcon icon={<SiTailwindcss />} name="Tailwind CSS" />
            <TechIcon icon={<FaGithub />} name="Git/GitHub" />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 text-center px-4 max-w-4xl mx-auto">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
            <div className="text-xl sm:text-2xl font-bold text-cyan-400">1+</div>
            <div className="text-xs sm:text-sm text-gray-300">Years Experience</div>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
            <div className="text-xl sm:text-2xl font-bold text-purple-400">3+</div>
            <div className="text-xs sm:text-sm text-gray-300">Projects Done</div>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
            <div className="text-xl sm:text-2xl font-bold text-pink-400">10+</div>
            <div className="text-xs sm:text-sm text-gray-300">Happy Clients</div>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
            <div className="text-xl sm:text-2xl font-bold text-yellow-400">24/7</div>
            <div className="text-xs sm:text-sm text-gray-300">Support</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

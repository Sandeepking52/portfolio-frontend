import React from "react";
import { FaReact, FaLightbulb, FaGlobe, FaHeart } from "react-icons/fa";
import SocialMedia from "./SocialMedia";

export default function About() {
  const techStack = [
    { name: "React.js", color: "bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-white" },
    { name: "Spring Boot", color: "bg-green-100 text-green-800 dark:bg-green-800 dark:text-white" },
    { name: "MongoDB", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-700 dark:text-white" },
    { name: "Tailwind CSS", color: "bg-purple-100 text-purple-800 dark:bg-purple-800 dark:text-white" },
    { name: "Java", color: "bg-pink-100 text-pink-800 dark:bg-pink-800 dark:text-white" },
    { name: "JavaScript", color: "bg-orange-100 text-orange-800 dark:bg-orange-700 dark:text-white" },
    { name: "Node.js", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-800 dark:text-white" }
  ];

  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 
                 bg-gradient-to-br from-gray-50 to-blue-50 
                 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-6">
            About Me
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-blue-600 dark:bg-yellow-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 flex justify-center">
            <div className="relative">
              <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 
                              mx-auto rounded-full shadow-2xl overflow-hidden border-4 border-white">
                <img
                  src="Sandeep.jpg"
                  alt="Sandeep Upadhyay"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 
                              w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 
                              bg-blue-600 dark:bg-blue-400 rounded-full 
                              flex items-center justify-center text-white">
                <FaReact className="text-2xl sm:text-3xl md:text-4xl animate-spin-slow" />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 px-4 sm:px-0">
            <div className="max-w-none">
              <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg lg:text-xl leading-relaxed mb-4 sm:mb-6 text-center lg:text-left">
                Hello there! I'm{" "}
                <span className="font-bold text-blue-600 dark:text-yellow-400 text-lg sm:text-xl lg:text-2xl">
                  Sandeep Upadhyay
                </span>
                , a passionate Full Stack Web Developer who thrives on turning 
                ideas into digital reality.
              </p>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg mb-4 sm:mb-6 text-center lg:text-left">
                I specialize in crafting clean, efficient, and user-centric web 
                applications using modern technologies like{" "}
                <strong className="text-blue-600 dark:text-blue-300">React.js</strong>,{" "}
                <strong className="text-green-600 dark:text-green-300">Spring Boot</strong>, and{" "}
                <strong className="text-yellow-600 dark:text-yellow-300">MongoDB</strong>.
              </p>

              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 text-center lg:text-left">
                When I'm not coding, you'll find me exploring new technologies, 
                contributing to open-source projects, or solving complex problems 
                that make a real difference. I'm currently diving deeper into 
                backend architecture and cloud deployment strategies.
              </p>

              <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg dark:shadow-md">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 lg:mb-6 text-gray-800 dark:text-white text-center">
                  My Tech Arsenal
                </h3>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 lg:gap-4">
                  {techStack.map((tech, index) => (
                    <span
                      key={index}
                      className={`${tech.color} px-3 py-1 sm:px-4 sm:py-2 lg:px-5 lg:py-2 
                        rounded-full text-xs sm:text-sm lg:text-base font-medium 
                        transition-all duration-300 hover:scale-105 hover:shadow-md cursor-pointer`}
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Section */}
        <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          <div className="text-center p-4 sm:p-6 lg:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <FaLightbulb className="mx-auto text-yellow-400 dark:text-yellow-300 text-3xl mb-3" />
            <div className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white mb-1">Creative Thinker</div>
            <p className="text-sm text-gray-600 dark:text-gray-300">Solving problems with clean, scalable code and fresh ideas.</p>
          </div>
          <div className="text-center p-4 sm:p-6 lg:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <FaGlobe className="mx-auto text-blue-500 dark:text-blue-400 text-3xl mb-3" />
            <div className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white mb-1">Global Vision</div>
            <p className="text-sm text-gray-600 dark:text-gray-300">Always learning, growing, and building solutions for real-world impact.</p>
          </div>
          <div className="text-center p-4 sm:p-6 lg:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <FaHeart className="mx-auto text-pink-500 dark:text-pink-400 text-3xl mb-3" />
            <div className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white mb-1">Passion Driven</div>
            <p className="text-sm text-gray-600 dark:text-gray-300">Code with heart. Every line matters, every pixel counts.</p>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="mt-16">
          <SocialMedia />
        </div>
      </div>
    </section>
  );
}

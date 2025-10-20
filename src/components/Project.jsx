// src/components/Projects.jsx
import React from "react";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projectList = [
    {
      title: "VroomRent – Car Rental System",
      description: "A modern web-based car rental system featuring real-time booking, user authentication, and payment integration. Built with React for responsive frontend and Spring Boot for robust backend services.",
      github: "https://github.com/Sandeepking52/vroom-rent",
      demo: "https://vroom-rentcar.netlify.app/",
      tags: ["React", "Spring Boot", "MongoDB", "Payment Gateway"],
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "LandSpot",
      description: "LandSpot is a modern web application designed to simplify land listing and property management. It allows users to post, browse, and manage land listings with detailed information, images, and location mapping. Built with a responsive frontend and a robust backend, LandSpot ensures a smooth, user-friendly experience for buyers and sellers alike",
      github: "https://github.com/Sandeepking52/landspot",
      demo: "https://landspot.netlify.app/",
      tags: ["React", "Node.js", "MongoDB", "JWT Auth"],
      color: "from-emerald-500 to-teal-600"
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio showcasing projects and skills with smooth animations, responsive design, and contact integration. Features dark mode and modern UI components.",
      github: "https://github.com/Sandeepking52/MyPortfolio",
      demo: "#",
      tags: ["React", "Spring Boot", "Tailwind CSS", "Framer Motion"],
      color: "from-orange-500 to-red-600"
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden transition-colors duration-300"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/30 to-purple-200/30 dark:from-blue-800/20 dark:to-purple-800/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 dark:from-teal-800/20 dark:to-emerald-800/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* Header Section */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-white/70 dark:bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-200/50 dark:border-white/20 mb-6">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Featured Work</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-700 via-purple-700 to-blue-800 bg-clip-text text-transparent dark:from-blue-300 dark:via-purple-300 dark:to-blue-400 mb-4">
            Projects
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Explore my latest projects that showcase modern web development practices, 
            creative problem-solving, and attention to user experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, idx) => (
            <div
              key={idx}
              className="group relative animate-slideInUp"
              style={{
                animationDelay: `${idx * 100}ms`,
                animationDuration: "0.6s",
                animationTimingFunction: "ease-out",
                animationFillMode: "forwards"
              }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white/80 dark:bg-white/10 backdrop-blur-sm px-6 sm:px-8 py-4 rounded-2xl border border-gray-200/50 dark:border-white/20 shadow-lg dark:shadow-none">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"></div>
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full"></div>
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-full"></div>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-gray-800 dark:text-white">Want to see more?</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Check out my GitHub for additional projects</p>
            </div>
          </div>
        </div>
      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}

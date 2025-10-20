import React from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const experiences = [
  {
    year: "Feb 2025 – May 2025",
    title: "Web Developer Intern",
    company: "Shri Balaji Infotech, Lucknow",
    description:
      "Worked on real-world web development projects using React.js, Spring Boot, MongoDB Atlas, and REST APIs.",
    skills: ["React.js", "Spring Boot", "MongoDB", "REST APIs", "Git"],
    type: "work",
    achievements: [
      "Developed 3 production-ready web applications",
      "Improved application performance by 30%",
      "Collaborated with cross-functional teams",
    ],
  },
  {
    year: "2023 – 2025",
    title: "MCA (Masters of Computer Applications)",
    company: "BBD University, Lucknow",
    description:
      "Completed comprehensive coursework and built multiple projects including VroomRent and portfolio using MERN and Spring Boot stack.",
    skills: ["MERN Stack", "Spring Boot", "Database Design", "Software Engineering"],
    type: "education",
    achievements: [
      "Maintained 8.5+ CGPA throughout the program",
      "Led team projects with 5+ members",
      "Presented research on web optimization",
    ],
  }
];

export default function Experience() {
  const getIconForType = (type) => {
    return type === "work" ? (
      <FaBriefcase className="text-blue-600 dark:text-blue-400" size={24} />
    ) : (
      <FaGraduationCap className="text-green-600 dark:text-green-400" size={24} />
    );
  };

  const getColorForType = (type) => {
    switch (type) {
      case "work":
        return {
          bg: "bg-blue-500",
          text: "text-blue-600 dark:text-blue-400",
          lightBg: "bg-blue-50 dark:bg-blue-900",
          border: "border-blue-200 dark:border-blue-500",
        };
      case "education":
        return {
          bg: "bg-green-500",
          text: "text-green-600 dark:text-green-400",
          lightBg: "bg-green-50 dark:bg-green-900",
          border: "border-green-200 dark:border-green-500",
        };
      default:
        return {
          bg: "bg-gray-500",
          text: "text-gray-600 dark:text-gray-400",
          lightBg: "bg-gray-50 dark:bg-gray-800",
          border: "border-gray-200 dark:border-gray-500",
        };
    }
  };

  return (
    <section
      id="experience"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto text-gray-800 dark:text-gray-100">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">My Journey</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6">
            A timeline of my professional growth, educational achievements, and key milestones.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          <div className="absolute left-4 sm:left-8 lg:left-1/2 lg:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 rounded-full"></div>

          <div className="space-y-16">
            {experiences.map((exp, index) => {
              const color = getColorForType(exp.type);
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-4 sm:left-8 lg:left-1/2 lg:-translate-x-1/2 w-12 h-12 lg:w-14 lg:h-14 bg-white dark:bg-gray-900 border-4 border-blue-500 rounded-full flex items-center justify-center shadow z-10">
                    {getIconForType(exp.type)}
                  </div>

                  <div
                    className={`ml-16 sm:ml-24 lg:ml-0 w-full lg:w-5/12 ${
                      isEven ? "lg:mr-auto lg:pr-8" : "lg:ml-auto lg:pl-8"
                    }`}
                  >
                    <div
                      className={`p-6 sm:p-8 lg:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 ${color.border} bg-white dark:bg-gray-800`}
                    >
                      <div
                        className={`inline-block px-4 py-2 ${color.lightBg} ${color.text} rounded-full text-sm font-semibold mb-4`}
                      >
                        {exp.year}
                      </div>

                      <h3 className="text-2xl font-bold mb-2">{exp.title}</h3>
                      <p className="text-lg font-semibold text-gray-600 dark:text-gray-300 mb-4">
                        {exp.company}
                      </p>
                      <p className="text-gray-700 dark:text-gray-400 mb-6 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold mb-2">Key Skills:</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill, i) => (
                            <span
                              key={i}
                              className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-medium px-3 py-1 rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold mb-2">Key Achievements:</h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((ach, i) => (
                            <li
                              key={i}
                              className="flex items-start text-sm text-gray-700 dark:text-gray-300"
                            >
                              <span className="text-green-500 mr-2 mt-1">✓</span>
                              {ach}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-10 rounded-2xl text-white shadow-xl">
            <h3 className="text-3xl font-bold mb-4">Ready for New Challenges</h3>
            <p className="opacity-90 mb-6">
              I’m always excited to take on new projects and collaborate with amazing teams.
            </p>
            <button className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200">
              Let's Connect
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

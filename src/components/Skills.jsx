import React from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaNodeJs,
  FaJava,
  FaDatabase,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiSpringboot, SiPostman } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "React.js", icon: <FaReact className="text-blue-500" /> },
    { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-600" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-500" /> },
    { name: "Spring Boot", icon: <SiSpringboot className="text-green-600" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-700" /> },
    { name: "Java", icon: <FaJava className="text-red-600" /> },
    { name: "MySQL", icon: <FaDatabase className="text-yellow-600" /> },
    { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
  ];

  return (
    <section id="skills" className="py-16 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-blue-600 dark:text-yellow-400 mb-10">
           My Skills
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md hover:scale-105 transform transition"
            >
              <div className="text-4xl mb-2">{skill.icon}</div>
              <p className="text-sm font-medium">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

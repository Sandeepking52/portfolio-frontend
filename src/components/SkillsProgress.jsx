// src/components/SkillsProgress.jsx
import React from "react";

const skills = [
  { name: "React.js", level: 80, color: "bg-blue-500" },
  { name: "Spring Boot", level: 75, color: "bg-green-600" },
  { name: "MongoDB", level: 90, color: "bg-green-500" },
  { name: "Tailwind CSS", level: 85, color: "bg-cyan-500" },
  { name: "Java", level: 80, color: "bg-orange-500" },
  { name: "MySQL", level: 70, color: "bg-yellow-400" }, // ✅ MySQL added
];

export default function SkillsProgress() {
  return (
    <section id="skills" className="py-16 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-blue-700 dark:text-yellow-400 text-center mb-12">
          My Technical Skills
        </h2>

        {skills.map((skill, index) => (
          <div key={index} className="mb-6">
            <div className="flex justify-between mb-1">
              <span className="text-md font-medium text-gray-700 dark:text-gray-200">{skill.name}</span>
              <span className="text-sm text-gray-600 dark:text-gray-300">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
              <div
                className={`${skill.color} h-4 rounded-full transition-all duration-1000`}
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// src/components/ProjectCard.jsx
import React from "react";

export default function ProjectCard({ title, description, github, demo, tags = [], color = "from-blue-500 to-purple-600" }) {
  return (
    <div className={`relative bg-white dark:bg-gray-900 shadow-md dark:shadow-lg rounded-2xl p-6 w-full max-w-md transition-all duration-300 hover:shadow-xl dark:hover:shadow-2xl border border-gray-100 dark:border-gray-800`}>
      {/* Gradient Border Top Line */}
      <div className={`absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r ${color}`}></div>

      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
        {description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-auto">
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-white bg-gray-800 dark:bg-gray-700 px-4 py-2 rounded-md hover:bg-black dark:hover:bg-gray-600 transition"
        >
          GitHub
        </a>
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-white bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Live Demo
        </a>
      </div>
    </div>
  );
}

// src/components/ResumeButton.jsx

import React from "react";
import { FaDownload } from "react-icons/fa";

export default function ResumeButton() {
  return (
    <div className="text-center my-10">
      <a
        href="/SandeepResume-3.pdf"
        download
        className="inline-flex items-center gap-3 px-6 py-3 text-sm sm:text-base font-semibold rounded-full 
          bg-gradient-to-r from-blue-600 to-blue-700 
          text-white shadow-md hover:shadow-lg hover:scale-105 
          transition-all duration-300 ease-in-out

          dark:from-yellow-400 dark:to-yellow-500 dark:text-black 
          dark:hover:from-yellow-300 dark:hover:to-yellow-400 dark:shadow-yellow-300/40"
      >
        <FaDownload className="text-base sm:text-lg" />
        Download Resume
      </a>
    </div>
  );
}

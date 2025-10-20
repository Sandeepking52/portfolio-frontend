import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function SocialMedia() {
  const socialLinks = [
    {
      name: "Facebook",
      icon: <FaFacebookF />,
      url: "https://facebook.com/yourprofile",
      color: "hover:text-blue-600"
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      url: "https://instagram.com/yourprofile",
      color: "hover:text-pink-500"
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn />,
      url: "https://github.com/Sandeepking52",
      color: "hover:text-blue-700"
    },
    {
      name: "GitHub",
      icon: <FaGithub />,
      url: "https://github.com/yourusername",
      color: "hover:text-gray-800"
    }
  ];

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 text-center">
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
        Connect With Me
      </h3>
      <div className="flex justify-center gap-6 sm:gap-8 flex-wrap">
        {socialLinks.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-2xl sm:text-3xl transition-colors duration-300 ${link.color}`}
            aria-label={link.name}
          >
            {link.icon}
          </a>
        ))}
      </div>
    </section>
  );
}

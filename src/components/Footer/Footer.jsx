import React from "react";
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw] ">
      <div className="container mx-auto text-center">
        <h2 className="text-xl font-semibold text-purple-500">Vanshika Garg</h2>
        {/* navigation links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>
        {/* social media icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6 items-center">
          {[
            {
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/vanshika-garg-2ba83b25a/",
            },
            {
              icon: <FaInstagram />,
              link: "https://www.instagram.com/_me_vanshika03?igsh=cnVvY3NkNzl3dmI1",
            },
            { icon: <FaGithub />, link: "https://github.com/VanshikaGarg03" },
            {
              icon: (
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png"
                  alt="LeetCode"
                  className="w-7 h-7 object-contain"
                />
              ),
              link: "https://leetcode.com/u/_Vanshika_garg_/",
            },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110 "
            >
              {item.icon}
            </a>
          ))}
        </div>
        {/* copyright text */}
        <p className="text-sm text-gray-4oo mt-6">
        © 2025 Vanshika Garg. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

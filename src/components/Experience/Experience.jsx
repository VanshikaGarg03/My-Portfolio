import React from "react";
import { experiences } from "../../constants"; // Import your data

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Timeline wrapper */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute sm:left-1/2 left-0 top-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white h-full"></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => {
          const leftSide = index % 2 === 0;
          return (
            <div
              key={experience.id}
              className="relative grid grid-cols-1 sm:grid-cols-[1fr_56px_1fr] sm:gap-4 items-center mb-16"
            >
              {/* Dot for mobile */}
              <div className="sm:hidden absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                <div className="bg-gray-400 border-4 border-[#8245ec] w-12 h-12 rounded-full overflow-hidden flex items-center justify-center">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>

              {/* Dot for sm+ */}
              <div className="hidden sm:flex sm:col-start-2 sm:row-start-1 justify-center z-10">
                <div className="bg-gray-400 border-4 border-[#8245ec] w-16 h-16 rounded-full overflow-hidden flex items-center justify-center">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>

              {/* Card */}
              <div
                className={`${
                  leftSide ? "sm:col-start-1" : "sm:col-start-3"
                } sm:row-start-1`}
              >
                <div className="w-full max-w-xl ml-8 sm:ml-0 p-4 sm:p-6 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-105">
                  {/* Header (logo + role/company/date) */}
                  <div className="flex items-center space-x-6">
                    <div className="w-16 h-16 bg-white rounded-md overflow-hidden">
                      <img
                        src={experience.img}
                        alt={experience.company}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-semibold text-white">
                          {experience.role}
                        </h3>
                        <h4 className="text-md sm:text-sm text-gray-300">
                          {experience.company}
                        </h4>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        {experience.date}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-gray-400">{experience.desc}</p>

                  {/* Skills */}
                  <div className="mt-4">
                    <h5 className="font-medium text-white">Skills:</h5>
                    <ul className="flex flex-wrap mt-2">
                      {experience.skills.map((skill, i) => (
                        <li
                          key={i}
                          className="bg-[#8245ec] text-gray-300 px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400"
                        >
                          {skill}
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
    </section>
  );
};

export default Experience;

import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    period: "2024 — Present",
    role: "Full Stack Developer",
    company: "Independent / Project Base",
    location: "Remote",
    description:
      "Building scalable React & Node.js web applications, crafting modular UI component libraries, and optimizing backend MongoDB databases.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
  {
    period: "2023 — 2024",
    role: "Frontend Engineer",
    company: "Web Studio",
    location: "Dhaka, Bangladesh",
    description:
      "Implemented high-performance web templates with React and Tailwind CSS, focusing on micro-interactions, smooth animations, and accessibility.",
    techStack: ["React", "Tailwind CSS", "Framer Motion", "REST APIs"],
  },
  {
    period: "2022 — 2023",
    role: "Junior Web Developer",
    company: "Digital Solutions Ltd.",
    location: "Chittagong, Bangladesh",
    description:
      "Assisted in developing dynamic frontend components, integrating REST APIs, and maintaining client platform deployments.",
    techStack: ["JavaScript", "HTML/CSS", "Git", "API Integration"],
  },
];

// Framer Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 200, damping: 20 },
  },
};

const dotVariants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },
};

const Experience = () => {
  return (
    <section className="w-full max-w-3xl mx-auto flex flex-col py-6 px-5 md:px-8 bg-[#fbf9f6] border border-[#d8d0c3] rounded-2xl shadow-sm h-[480px] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#d8d0c3] [&::-webkit-scrollbar-thumb]:rounded-full">
      
      {/* Sticky Header */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 bg-[#fbf9f6]/95 backdrop-blur-sm z-10 py-2 mb-6 border-b border-[#d8d0c3]/50"
      >
        <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#1c1815]">
          Experience
        </h2>
      </motion.div>

      {/* Timeline Container */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative border-l-2 border-[#d8d0c3] ml-2"
      >
        {experiences.map((exp, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            className="relative pl-5 md:pl-6 pb-8 group last:pb-2"
          >
            {/* Animated Dot */}
            <motion.span 
              variants={dotVariants}
              className="absolute -left-[6px] top-3 w-2.5 h-2.5 rounded-full bg-[#a85a2a] ring-[3px] ring-[#fbf9f6] group-hover:scale-125 group-hover:bg-[#8c4a20] transition-all duration-300" 
            />

            {/* Content Card - Replaced stark white with a cohesive warm tint */}
            <div className="bg-[#f2ede4]/60 group-hover:bg-[#eae2d5]/80 -ml-2 p-4 rounded-xl border border-[#d8d0c3]/40 group-hover:border-[#d8d0c3] shadow-sm group-hover:shadow transition-all duration-300">
              
              <span className="text-[11px] font-serif font-medium text-[#a85a2a] tracking-wide block mb-1">
                {exp.period}
              </span>

              <h3 className="text-lg font-serif font-bold text-[#1c1815] mb-0.5 group-hover:text-[#a85a2a] transition-colors duration-300">
                {exp.role}
              </h3>

              <div className="text-xs font-serif text-[#7a7368] mb-2 flex items-center flex-wrap gap-1">
                <span className="text-[#3a332c] font-medium">{exp.company}</span>
                {exp.location && (
                  <>
                    <span className="opacity-50 text-[9px]">•</span>
                    <span>{exp.location}</span>
                  </>
                )}
              </div>

              <p className="text-xs font-serif text-[#524b43] leading-relaxed max-w-2xl mb-3">
                {exp.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5">
                {exp.techStack.map((tech, idx) => (
                  <span 
                    key={idx}
                    className="px-2 py-0.5 bg-[#fbf9f6] border border-[#d8d0c3] text-[#423b34] font-serif text-[10px] rounded font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Experience;
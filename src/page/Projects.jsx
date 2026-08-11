import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  ArrowLeft,
  Layers,
  CheckCircle2,
  Code2,
  Sparkles,
} from "lucide-react";

const projectsList = [
  {
    id: "devcommerce",
    title: "Ecommerce Website",
    tagline: "High-Performance Full-Stack E-Commerce Engine",
    role: "Full-Stack Developer",
    description:
      "Scalable web application featuring dynamic catalog management, persistent shopping sessions, and JWT-based security.",
    longDescription:
      "Ecommerce is a full-stack platform built to deliver fast, secure online shopping workflows. It combines token authentication with clean database modeling to maintain quick response times during product queries and user sessions.",
    highlights: [
      "Secured API endpoints with JWT signing & bcrypt password hashing.",
      "Optimized MongoDB schemas for fast product filtering and cart operations.",
      "Built clean, responsive UI layouts with Tailwind CSS and React state management.",
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://devstore-online.vercel.app",
  },
  {
    id: "central-archive",
    title: "Central Archive",
    tagline: "High-Density System Log & Activity Portal",
    role: "Frontend & UI Developer",
    description:
      "Enterprise activity dashboard tailored for high-density historical data visualization, filtering, and real-time activity views.",
    longDescription:
      "Central Archive serves as an interactive dashboard for tracking activity streams across complex systems. Designed with modular UI components, it enables users to search logs and inspect audit histories effortlessly.",
    highlights: [
      "Engineered flexible data-table components handling high-density log feeds.",
      "Implemented smooth UI transitions and micro-interactions using Framer Motion.",
      "Structured clean state flows for multi-parameter search and historical filtering.",
    ],
    techStack: ["React", "Tailwind CSS", "Framer Motion", "Express"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    id: "prelimaster-bcs-preparation",
    title: "PreliMaster",
    tagline: "Interactive Competitive Exam Preparation Hub",
    role: "Full-Stack Developer",
    description:
      "Educational web portal offering interactive practice quiz modules, real-time grading, and progress tracking for students.",
    longDescription:
      "PreliMaster streamlines competitive exam prep through organized study modules and instant quiz evaluation. It helps candidates track performance metrics across multiple academic subjects.",
    highlights: [
      "Designed dynamic quiz state logic delivering instant feedback on exam submission.",
      "Integrated secure database structures for subject-wise question bank indexing.",
      "Ensured lightweight mobile responsiveness for mobile study sessions.",
    ],
    techStack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://bcs-mu.vercel.app",
  },
  {
    id: "thikana",
    title: "Thikana",
    tagline: "Real Estate & Tenant Management System",
    role: "Full-Stack Developer",
    description:
      "Property platform designed to automate unit listings, lease management, and tenant communications.",
    longDescription:
      "Thikana simplifies real estate management with an organized admin workspace for managing rental units, lease agreements, and payment records in one place.",
    highlights: [
      "Created structured dashboard views for monitoring active tenant agreements.",
      "Built REST API endpoints for updating unit status and tenant records.",
      "Designed accessible interface cards with quick-action contact shortcuts.",
    ],
    techStack: ["React", "Tailwind CSS", "Node.js"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="w-full max-w-3xl mx-auto h-full max-h-[calc(100vh-6rem)] flex flex-col justify-center  no-scrollbar pr-2  py-6 md:py-4 font-serif">
      <AnimatePresence mode="wait">
        {selectedProject ? (
          /* --- DETAILED INLINE VIEW WITH FRAMER MOTION --- */
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-[#eae2d5]/80 p-4 pb-2 md:p-8 rounded-2xl border border-[#d8d0c3] shadow-sm"
          >
            {/* Back Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#a85a2a] hover:text-[#1c1815] transition-colors mb-6 group cursor-pointer"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              <span>Back to All Projects</span>
            </button>

            {/* Title & Meta Info */}
            <div className="mb-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h2 className="text-2xl md:text-3xl font-bold text-[#1c1815]">
                  {selectedProject.title}
                </h2>
                <span className="px-2.5 py-0.5 bg-[#a85a2a]/10 border border-[#a85a2a]/30 rounded-full text-xs font-medium text-[#a85a2a]">
                  {selectedProject.role}
                </span>
              </div>
              <p className="text-sm font-medium text-[#a85a2a]">
                {selectedProject.tagline}
              </p>
            </div>

            {/* Overview */}
            <p className="text-sm md:text-base text-[#524b43] leading-relaxed mb-6">
              {selectedProject.longDescription}
            </p>

            {/* Key Engineering Highlights (Recruiter Focus) */}
            <div className="mb-6 bg-[#f2ede4]/80 p-4 rounded-xl border border-[#d8d0c3]/70">
              <h4 className="text-xs uppercase tracking-wider font-bold text-[#8c8275] mb-3 flex items-center space-x-1.5">
                <Sparkles size={14} className="text-[#a85a2a]" />
                <span>Engineering Highlights</span>
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((highlight, index) => (
                  <li
                    key={index}
                    className="flex items-start space-x-2 text-xs md:text-sm text-[#423b34] leading-relaxed"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-[#a85a2a] shrink-0 mt-0.5"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mb-4">
              <h4 className="text-xs uppercase tracking-wider font-bold text-[#8c8275] mb-2.5 flex items-center space-x-1.5">
                <Layers size={14} />
                <span>Technologies Used</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-[#f2ede4] border border-[#d8d0c3] rounded text-xs font-medium text-[#2c2621]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions (Live + Code) */}
            <div className="flex flex-wrap items-center gap-3  border-t border-[#d8d0c3]/60">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 bg-[#1c1815] text-[#f2ede4] rounded-lg text-xs font-medium hover:bg-[#a85a2a] transition-colors shadow-sm"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={14} />
                </a>
              )}

              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 bg-[#f2ede4] border border-[#1c1815] text-[#1c1815] rounded-lg text-xs font-medium hover:bg-[#1c1815] hover:text-[#f2ede4] transition-colors"
                >
                  <Github size={14} />
                  <span>View Code</span>
                </a>
              )}
            </div>
          </motion.div>
        ) : (
          /* --- MAIN LIST VIEW WITH STAGGERED FRAMER ANIMATION --- */
          <motion.div
            key="list"
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            variants={containerVariants}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#1c1815]">
                  Featured Projects
                </h2>
                <p className="text-xs text-[#7a7368] mt-0.5">
                  Click any project to view architecture details & code.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {projectsList.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.01, x: 2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedProject(project)}
                  className="group flex items-center justify-between p-4 md:p-5 bg-[#eae2d5]/60 hover:bg-[#eae2d5] rounded-xl transition-all duration-200 border border-[#d8d0c3]/60 cursor-pointer shadow-xs"
                >
                  <div className="pr-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-lg md:text-xl font-bold text-[#1c1815] group-hover:text-[#a85a2a] transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-[11px] px-2 py-0.5 bg-[#d8d0c3]/50 rounded text-[#524b43]">
                        {project.role}
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-[#635b52] leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center space-x-1 text-[#8c8275] group-hover:text-[#a85a2a] transition-colors shrink-0">
                    <span className="text-xs font-medium hidden md:inline">
                      Details
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
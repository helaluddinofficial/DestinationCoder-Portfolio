import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter, ArrowRight, FolderOpenDot } from "lucide-react";
import Profile from "../assets/Helal_Uddin_swe-software_developer.png";

const Home = ({ setActiveTab }) => {
  const links = [
    { name: "GitHub", href: " https://github.com/helaluddin-swe", icon: Github },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/helaluddin-swe", icon: Linkedin },
    { name: "X(Twitter)", href: "https://x.com/helal_uddin_swe", icon:Twitter },
    { name: "Email", href: "mailto:ahmedhelaluddin0330@gmail.com", icon: Mail },
  ];

  const coreTech = ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"];

  return (
    <section className="flex flex-col md:flex-row items-center justify-between w-full max-w-4xl py-6 font-serif gap-8 md:gap-12">
      
      {/* Left Column: Text & Content */}
      <div className="flex flex-col justify-center max-w-xl flex-1">
        {/* Recruiter Status Tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-[#a85a2a]/10 border border-[#a85a2a]/30 rounded-full w-fit mb-5"
        >
          <span className="w-2 h-2 rounded-full bg-[#a85a2a] animate-pulse" />
          <span className="text-xs text-[#a85a2a] font-medium tracking-wide">
            Open for Full-time Roles
          </span>
        </motion.div>

        {/* Name & Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#1c1815] tracking-tight mb-2">
            Helal Uddin
          </h1>
          <h2 className="text-lg text-[#a85a2a] font-medium mb-4">
            Full Stack Software Developer
          </h2>
        </motion.div>

        {/* Concise Bio */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm md:text-base text-[#524b43] leading-relaxed mb-6"
        >
          I build scalable web applications, RESTful APIs, and modern frontends with a focus on clean architecture and smooth UI performance.
        </motion.p>

        {/* Core Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {coreTech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-[#eae2d5]/80 border border-[#d8d0c3] rounded text-xs font-medium text-[#2c2621]"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center space-x-3 mb-8"
        >
          <button
            onClick={() => setActiveTab && setActiveTab("projects")}
            className="flex items-center space-x-2 px-5 py-2.5 bg-[#1c1815] text-[#f2ede4] rounded-lg text-xs font-medium hover:bg-[#a85a2a] transition-colors shadow-sm"
          >
            <span>View Projects</span>
            <FolderOpenDot size={14}/>
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="flex items-center space-x-6 pt-5 border-t border-[#d8d0c3]/60"
        >
          {links.map(({ name, href, icon:Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-xs font-medium text-[#423b34] hover:text-[#a85a2a] transition-colors group"
            >
              <Icon size={16} className="text-[#8c8275] group-hover:text-[#a85a2a] transition-colors" />
              <span className="underline underline-offset-4 decoration-[#d8d0c3] group-hover:decoration-[#a85a2a] transition-colors">
                {name}
              </span>
            </a>
          ))}
        </motion.div>
      </div>

      {/* Right Column: Profile Image (Desktop Only) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        className="hidden md:flex shrink-0 relative group cursor-default"
      >
        {/* Soft Background Glow */}
        <div className="absolute inset-0 rounded-full bg-linear-to-tr from-[#a85a2a]/30 to-[#d8d0c3]/50 blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-70 translate-y-2 translate-x-2"></div>
        
        {/* Image Container */}
        <div className="relative w-56 h-56 lg:w-72 lg:h-72 rounded-full p-2 bg-[#f2ede4] border border-[#d8d0c3] shadow-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:shadow-lg">
          <img
            src={Profile}
            alt="Helal Uddin - Software Developer"
            className="w-full h-full object-cover rounded-full grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-in-out"
          />
        </div>
      </motion.div>

    </section>
  );
};

export default Home;
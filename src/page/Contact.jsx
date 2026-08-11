import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Clock, Linkedin, Github, Send } from "lucide-react";

const Contact = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <section className="w-full max-w-2xl mx-auto py-8 md:py-12 font-serif">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1c1815] mb-3">
            Get in Touch
          </h2>
          <p className="text-sm md:text-base text-[#524b43] leading-relaxed max-w-lg">
            Actively exploring full-time software engineering opportunities. Whether you have a position to fill, a project idea, or just want to connect, my inbox is open.
          </p>
        </motion.div>

        {/* Recruiter-Friendly Info Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {/* Location / Timezone */}
          <div className="flex flex-col p-4 bg-[#eae2d5]/60 border border-[#d8d0c3]/60 rounded-xl shadow-sm">
            <div className="flex items-center space-x-2 text-[#8c8275] mb-2">
              <MapPin size={16} />
              <span className="text-xs uppercase tracking-wider font-bold">Location & Time</span>
            </div>
            <p className="text-sm font-medium text-[#1c1815]">Chattogram, Bangladesh</p>
            <div className="flex items-center space-x-1.5 mt-1 text-[#635b52] text-xs">
              <Clock size={13} />
              <span>UTC+6 (Standard Time)</span>
            </div>
          </div>

          {/* Response Time / Status */}
          <div className="flex flex-col p-4 bg-[#eae2d5]/60 border border-[#d8d0c3]/60 rounded-xl shadow-sm">
            <div className="flex items-center space-x-2 text-[#8c8275] mb-2">
              <Mail size={16} />
              <span className="text-xs uppercase tracking-wider font-bold">Availability</span>
            </div>
            <p className="text-sm font-medium text-[#1c1815]">Available for Interviews</p>
            <div className="flex items-center space-x-1.5 mt-1 text-[#635b52] text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a85a2a] animate-pulse" />
              <span>Typically responds within 12 hours</span>
            </div>
          </div>
        </motion.div>

        {/* Primary Call to Action */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
          <a
            href="mailto:ahmedhelaluddin0330@gmail.com"
            className="flex items-center space-x-2 px-6 py-3 bg-[#1c1815] text-[#f2ede4] rounded-lg text-sm font-medium hover:bg-[#a85a2a] transition-all shadow-md hover:shadow-lg active:scale-95 group"
          >
            <Send size={16} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            <span>Send an Email</span>
          </a>

          {/* Secondary Social Links */}
          <div className="flex items-center space-x-4 pl-2">
            <a
              href=" https://www.linkedin.com/in/helaluddin-swe"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-[#524b43] hover:text-[#a85a2a] hover:bg-[#eae2d5] rounded-full transition-colors border border-transparent hover:border-[#d8d0c3]/60"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com/helaluddin-swe"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-[#524b43] hover:text-[#a85a2a] hover:bg-[#eae2d5] rounded-full transition-colors border border-transparent hover:border-[#d8d0c3]/60"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
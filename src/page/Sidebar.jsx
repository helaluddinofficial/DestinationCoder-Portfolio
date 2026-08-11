import React from "react";
import { Home as HomeIcon, ArrowRight, Briefcase, Mail, FolderOpenDot } from "lucide-react";

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: "home", label: "Home", icon: HomeIcon },
    { id: "projects", label: "Projects", icon: FolderOpenDot },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  return (
    <nav className="fixed z-50 transition-all duration-300
      /* Mobile Layout: Fixed Bottom Navigation Bar */
      bottom-0 left-0 w-full h-16 bg-[#eae4d9] border-t border-[#d8d0c3] flex flex-row justify-around items-center px-4
      /* Desktop Layout: Fixed Right Sidebar */
      md:bottom-auto md:top-0 md:right-0 md:left-auto md:w-24 md:h-screen md:border-t-0 md:border-l md:flex-col md:justify-center md:space-y-8"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className="relative flex flex-col items-center justify-center group focus:outline-none"
          >
            {/* Active Indicator Bar */}
            {isActive && (
              <span className="absolute bg-[#a85a2a] transition-all duration-300
                /* Mobile: Horizontal Bar at top */
                -top-2.5 left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full
                /* Desktop: Vertical Bar on left edge */
                md:-left-6 md:top-1/2 md:-translate-y-1/2 md:w-[3px] md:h-8"
              />
            )}

            {/* Icon */}
            <Icon
              size={20}
              className={`transition-colors duration-200 ${
                isActive ? "text-[#a85a2a]" : "text-[#7a7368] group-hover:text-[#2c2621]"
              }`}
            />

            {/* Label */}
            <span
              className={`text-xs mt-1 transition-colors duration-200 font-serif ${
                isActive ? "text-[#a85a2a] font-medium" : "text-[#7a7368] group-hover:text-[#2c2621]"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default Sidebar;
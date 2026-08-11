import React, { useState } from "react";
import Home from "./page/Home";
import Projects from "./page/Projects";
import Experience from "./page/Experience";
import Contact from "./page/Contact";
import Sidebar from "./page/Sidebar";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <Home setActiveTab={setActiveTab} />;
      case "projects":
        return <Projects />;
      case "experience":
        return <Experience />;
      case "contact":
        return <Contact />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f2ede4] text-[#1c1815] selection:bg-[#a85a2a] selection:text-white">
      {/* Right Sidebar on Desktop / Bottom Bar on Mobile */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container - Constrained to 100vh view */}
      <main className="h-full px-6 py-6 pb-20 md:pb-6 md:pr-28 md:pl-16 max-w-5xl mx-auto flex flex-col justify-center">
        {renderContent()}
      </main>
    </div>
  )
}
import React from "react";
import { motion } from "motion/react";
import { Github, Twitter, MessageSquare, ArrowUp } from "lucide-react";
import footer3DImg from "../assets/images/glossy_3d_form_1779356399963.png";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#050508]/100 pt-12 overflow-hidden border-t border-brand-purple/10">
      
      {/* Background glow vector */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[500px] h-[300px] bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative mx-auto max-w-5xl w-full z-10 px-6 md:px-12">

        {/* Brand details metadata info, links & socials row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 pb-8">
          {/* Logo brand */}
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-bold tracking-widest text-white">
              H<span className="text-purple-400">2</span>S
            </span>
          </div>

          {/* Clean human labels */}
          <p className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">
            © 2026 CODE THE FUTURE. ALL DATA SYNCHRONIZED SECURELY.
          </p>

          {/* Socials Column & scroll-to-top */}
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-full border border-gray-800 bg-neutral-950 text-gray-400 hover:text-brand-neon hover:border-brand-neon/40 transition-all" aria-label="Github link">
              <Github size={14} />
            </a>
            <a href="#" className="p-2 rounded-full border border-gray-800 bg-neutral-950 text-gray-400 hover:text-brand-neon hover:border-brand-neon/40 transition-all" aria-label="Twitter link">
              <Twitter size={14} />
            </a>
            <a href="#" className="p-2 rounded-full border border-gray-800 bg-neutral-950 text-gray-400 hover:text-brand-neon hover:border-brand-neon/40 transition-all" aria-label="Community forum">
              <MessageSquare size={14} />
            </a>
            <button
              onClick={handleScrollToTop}
              className="p-2 ml-2 rounded-full border border-brand-purple/30 bg-neutral-900/60 text-brand-neon hover:text-white hover:bg-brand-purple/30 transition-all cursor-pointer"
              aria-label="Scroll back to top of the page"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

      </div>

      {/* GIANT Bottom Glossy 3D Black Fluid form representing the requested background ornament */}
      <div className="relative w-full h-[150px] sm:h-[250px] md:h-[350px] pointer-events-none mt-8 overflow-hidden bg-bg-dark">
        <img
          src={footer3DImg}
          alt="Futuristic Glossy wave twisting footer"
          className="w-full h-full object-cover object-bottom translate-y-[10%] scale-105 mix-blend-multiply sm:mix-blend-normal opacity-95"
          referrerPolicy="no-referrer"
        />
        {/* Soft blackout overlay details to blend form naturally */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-bg-dark/20 to-bg-dark" />
      </div>

    </footer>
  );
}

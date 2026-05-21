import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "How to participate?", href: "#how-to-participate" },
    { name: "Challenges", href: "#challenges" },
    { name: "Schedules", href: "#schedules" },
    { name: "Rewards", href: "#rewards" },
    { name: "FAQs", href: "#faqs" },
  ];

  const handleScrollToSegment = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-6 left-0 right-0 z-50 px-4 md:px-8">
      <div 
        id="navbar-pill"
        className={`mx-auto max-w-5xl rounded-full bg-white px-6 py-2.5 transition-all duration-300 md:py-3 shadow-lg ${
          isScrolled ? "shadow-2xl border border-neutral-100" : ""
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Left: Brand/Logo */}
          <div className="flex items-center gap-2">
            <span className="font-display text-xl font-extrabold tracking-wider text-black md:text-2xl">
              H<span className="text-brand-purple">2</span>S
            </span>
          </div>

          {/* Middle: Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollToSegment(e, link.href)}
                className="font-sans text-xs font-semibold text-neutral-700 transition-colors hover:text-black"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right: CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#register"
              onClick={(e) => handleScrollToSegment(e, "#register")}
              className="rounded-full bg-brand-purple px-6 py-2 text-xs font-semibold text-white tracking-wide shadow-[0_4px_14px_rgba(112,0,255,0.25)] transition-all hover:bg-brand-purple-light hover:scale-105 active:scale-95"
            >
              Sign In
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex rounded-full p-1.5 text-neutral-800 hover:bg-neutral-100 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 right-4 mt-2 rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollToSegment(e, link.href)}
                  className="font-sans text-sm font-semibold text-neutral-700 hover:text-black"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-neutral-100 my-2" />
              <a
                href="#register"
                onClick={(e) => handleScrollToSegment(e, "#register")}
                className="w-full rounded-full bg-brand-purple py-2 text-center text-sm font-semibold text-white shadow-lg hover:bg-brand-purple-light"
              >
                Sign In
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

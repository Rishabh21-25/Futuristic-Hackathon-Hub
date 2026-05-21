import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function WhatIsHackathon() {
  // Live countdown state starting from 16d 12h 42m 31s so it always looks realistic and ticks live!
  const [timeLeft, setTimeLeft] = useState({
    days: 16,
    hours: 12,
    minutes: 42,
    seconds: 31,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        } else {
          // Reset to keep active ticking loop for illustrative high-fidelity impact
          return { days: 16, hours: 12, minutes: 42, seconds: 31 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleRegisterClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("register");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 5 high quality tech image layers matching mockup perfectly
  const collageImages = [
    {
      url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400&h=450",
      className: "absolute top-[18%] left-[0%] w-[42%] aspect-[3/4] z-20 rounded-xl border border-brand-purple/20 shadow-2xl",
      alt: "VR Headset Hacking",
    },
    {
      url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400&h=400",
      className: "absolute top-[0%] right-[0%] w-[45%] aspect-square z-15 rounded-xl border border-brand-purple/25 shadow-2xl",
      alt: "Glowing network sphere",
    },
    {
      url: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=400&h=300",
      className: "absolute top-[0%] left-[10%] w-[38%] aspect-[4/3] z-10 rounded-xl border border-brand-purple/15 opacity-80",
      alt: "Typing on cyberpunk glowing laptop",
    },
    {
      url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=400&h=350",
      className: "absolute bottom-[0%] left-[8%] w-[44%] aspect-[4/3] z-25 rounded-xl border border-brand-purple/30 shadow-2xl",
      alt: "Brainstorming and sticky notes wall",
    },
    {
      url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400&h=300",
      className: "absolute bottom-[8%] right-[2%] w-[45%] aspect-[4/3] z-20 rounded-xl border border-brand-purple/20 shadow-2xl",
      alt: "Team designing solutions",
    },
  ];

  const formatNumber = (num: number) => {
    return num < 10 ? `0${num}` : num;
  };

  return (
    <section id="what-is-hackathon" className="relative w-full bg-[#050508]/100 py-24 px-6 md:px-12 overflow-hidden border-t border-brand-purple/10">
      
      {/* Background glow vector */}
      <div className="absolute right-0 top-1/2 w-[450px] h-[450px] bg-brand-neon/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-6xl w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Headings & Countdown */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <span className="font-mono text-xs font-semibold tracking-[0.25em] text-brand-purple-light uppercase">
              ABOUT HACKATHON
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight uppercase">
              WHAT IS THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon to-brand-purple-light">
                HACKATHON?
              </span>
            </h2>
          </div>

          <div className="space-y-6 font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
            <p>
              The Lorem Ipsum Innovation Hackathon is a flagship event crafted to uncover pioneering ideas in science, technology, and system design. As technological advancements accelerate globally, this initiative aims to bridge academic knowledge with practical implementation.
            </p>
            <p>
              Participants will work on challenge statements designed by leading R&D units, applying theoretical expertise to build innovative prototypes and solutions with potential real-world application.
            </p>
          </div>

          {/* Submission Closing Widget */}
          <div className="space-y-3 pt-4">
            <span className="font-mono text-xs tracking-wider text-gray-400 block">
              Submission Closing In:
            </span>

            <div className="flex flex-wrap items-center gap-3">
              <div className="border border-neutral-800 bg-neutral-950/60 px-6 py-2.5 rounded-md text-white font-mono font-bold tracking-widest text-xs sm:text-sm">
                {formatNumber(timeLeft.days)}d {formatNumber(timeLeft.hours)}h {formatNumber(timeLeft.minutes)}m {formatNumber(timeLeft.seconds)}s
              </div>
              
              <button
                onClick={handleRegisterClick}
                className="rounded-md bg-[#581c87]/90 px-6 py-2.5 text-xs font-semibold text-white tracking-wider hover:bg-brand-purple hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Register Now
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Elaborate Overlapping Collage of Images */}
        <div className="lg:col-span-6 relative w-full h-[380px] sm:h-[480px]">
          
          {/* Collage wrapper box with crosshair guides */}
          <div className="absolute inset-0 border border-brand-purple/10 rounded-3xl pointer-events-none">
            {/* Tiny interactive blueprint crosshairs */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-brand-neon -translate-x-[2px] -translate-y-[2px]" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-brand-neon translate-x-[2px] -translate-y-[2px]" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-brand-neon -translate-x-[2px] translate-y-[2px]" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-brand-neon translate-x-[2px] translate-y-[2px]" />
            
            {/* Center blueprint guides representing layout design lines */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-brand-purple/10" />
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-brand-purple/10" />
          </div>

          {/* Render individual collage image layers with premium hover parallax transformation */}
          {collageImages.map((image) => (
            <motion.div
              key={image.url}
              className={image.className}
              whileHover={{ 
                scale: 1.05, 
                zIndex: 35,
                borderColor: "rgba(168, 85, 247, 0.6)",
                boxShadow: "0 15px 45px rgba(112, 0, 255, 0.4)" 
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-full h-full relative overflow-hidden rounded-xl">
                {/* Visual scanline static filter */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent pointer-events-none" />
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

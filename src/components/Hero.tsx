import React from "react";
import { motion } from "motion/react";
import heroImg from "../assets/images/future_hacker_hero_1779356345449.png";

export default function Hero() {
  const scrollToRegister = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("register");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-bg-dark pt-32 pb-20 px-6 md:px-12 flex flex-col justify-center">
      
      {/* Cinematic Ambient Glow Backdrops */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-brand-purple/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-neon/15 blur-[160px] pointer-events-none" />

      {/* Decorative Cyber Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e113a_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      {/* Hero Outer Wrapper */}
      <div className="relative mx-auto mt-8 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center z-10">
        
        {/* Left Side: Purple Hero Portrait Panel */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          {/* Outer capsule glowing box */}
          <div className="relative w-full max-w-[360px] aspect-[3/4] p-3 rounded-[32px] bg-brand-purple/10 border border-brand-purple/30 backdrop-blur-md overflow-hidden group shadow-[0_0_50px_rgba(112,0,255,0.15)]">
            
            {/* Animated neon background border pulse */}
            <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/20 via-transparent to-brand-neon/20 pointer-events-none" />
            
            {/* Ambient pulsing orb behind user */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-brand-purple/40 rounded-full filter blur-2xl group-hover:bg-brand-neon/50 transition-colors duration-500 pointer-events-none" />
            
            {/* Floating Cyberpunk character image */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full h-full rounded-[24px] overflow-hidden border border-brand-purple/20 flex items-end justify-center"
            >
              <img
                src={heroImg}
                alt="Code the Future Champion"
                className="h-[95%] w-auto object-contain object-bottom transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Slogan Label underneath panel */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 flex items-center gap-3"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-brand-neon animate-ping" />
            <span className="font-mono text-[10px] tracking-[0.25em] text-gray-400 uppercase">
              WHERE INNOVATION BECOMES REALITY
            </span>
          </motion.div>
        </motion.div>

        {/* Right Side: Headlines, Ribbon, and Register CTA */}
        <div className="lg:col-span-7 flex flex-col justify-center relative min-h-[400px]">
          
          {/* Abstract Wave / Ribbon Shape Background */}
          <div className="absolute right-0 top-0 overflow-visible opacity-50 md:opacity-75 pointer-events-none w-full h-full">
            <svg viewBox="0 0 400 400" className="w-[120%] h-[120%] -mr-[10%] -mt-[10%] text-brand-purple/25 filter blur-[2px] animate-pulse" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50,150 C120,40 280,22 350,150 C420,270 280,380 200,320 C120,260 80,320 50,220 Z" stroke="currentColor" strokeWidth="15" strokeLinecap="round" className="opacity-40" />
              <path d="M80,180 C140,80 260,60 320,180 C380,290 260,350 180,300 C100,250 110,290 80,180 Z" stroke="#bd34fe" strokeWidth="6" strokeDasharray="12 12" className="opacity-35" />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10 space-y-8"
          >
            {/* Giant Futuristic Headline */}
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]">
              <span className="text-white block">CODE THE</span>
              <span className="text-outline-purple block mt-1 tracking-wider">
                FUTURE
              </span>
            </h1>

            {/* CTA Buttons in exact alignment */}
            <div className="pt-6 flex flex-wrap gap-4 items-center">
              <button
                onClick={scrollToRegister}
                id="hero-register-btn"
                className="relative rounded-lg bg-brand-purple/70 backdrop-blur-md border border-brand-purple/40 px-10 py-3 text-sm font-semibold text-white tracking-wider shadow-lg hover:bg-brand-purple hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Register Now
              </button>
            </div>

          </motion.div>
        </div>

      </div>

      {/* Floating Sparkles and Nano Particles */}
      <div className="absolute top-2/3 right-1/2 w-1.5 h-1.5 rounded-full bg-brand-neon filter blur-[1px] animate-bounce pointer-events-none" />
      <div className="absolute top-1/3 right-12 w-2 h-2 rounded-full bg-brand-purple-light/80 animate-ping pointer-events-none duration-[4s]" />
      <div className="absolute bottom-16 left-24 w-1 h-1 rounded-full bg-white/60 pointer-events-none" />
    </section>
  );
}

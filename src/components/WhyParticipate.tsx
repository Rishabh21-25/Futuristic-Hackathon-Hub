import { motion } from "motion/react";
import astronautImg from "../assets/images/astronaut_space_1779356372951.png";

export default function WhyParticipate() {
  const leftCards = [
    {
      title: "Mentorship from Experts",
      description: "Gain invaluable insights and guidance from experienced technologists and domain experts.",
    },
    {
      title: "Networking",
      description: "Connect with peers, professionals, and innovation leaders from across the nation.",
    },
  ];

  const rightCards = [
    {
      title: "Internship Opportunities",
      description: "Stand a chance to secure internships at top institutions and innovation labs.",
    },
    {
      title: "Real-World Impact",
      description: "Contribute to meaningful challenges that aim to improve lives and systems at scale.",
    },
  ];

  return (
    <section id="why-participate" className="relative w-full bg-[#050508] py-24 px-6 md:px-12 overflow-hidden border-t border-brand-purple/10">
      
      {/* Dynamic Animated Ambient Background behind Astronaut */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none z-0">
        {/* Glowing deep purple flare */}
        <div className="absolute inset-0 rounded-full bg-brand-purple/10 blur-[130px]" />
        
        {/* Slowly rotating background grid/constellations */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="absolute inset-0 opacity-20 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:32px_32px]"
        />
      </div>

      <div className="relative mx-auto max-w-6xl w-full z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs sm:text-sm tracking-[0.3em] text-brand-neon font-semibold uppercase">
            WHY PARTICIPATE?
          </h2>
        </div>

        {/* 3-Part Responsive grid of cards, center orbital system, and side cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* LEFT COLUMN: 2 Callout Cards */}
          <div className="lg:col-span-4 space-y-8 z-10 ordering-1">
            {leftCards.map((card, idx) => (
              <div key={card.title} className="flex items-center gap-4 group">
                
                {/* Visual block connector structure */}
                <div className="flex-1 flex flex-col text-right">
                  <div className="p-6 rounded-2xl bg-brand-purple px-6 py-5 text-xs text-white uppercase font-bold tracking-wide shadow-[0_4px_25px_rgba(112,0,255,0.15)] border-l-4 border-brand-neon hover:scale-103 transition-transform duration-300">
                    <h3 className="font-display text-sm font-bold text-white mb-2">{card.title}</h3>
                    <p className="font-sans text-xs text-purple-200 leading-relaxed font-normal capitalize-none normal-case">{card.description}</p>
                  </div>
                </div>

                {/* Block connector element that touches center orbit (visible on desktop only) */}
                <div className="hidden lg:flex items-center">
                  <div className="w-6 h-3 bg-brand-neon/80 rounded-sm" />
                  <div className="w-8 h-1 bg-gradient-to-r from-brand-neon/80 to-brand-purple/20" />
                </div>

              </div>
            ))}
          </div>

          {/* MIDDLE COLUMN: Floating Astronaut centered in concentric circular rings */}
          <div className="lg:col-span-4 flex justify-center items-center relative py-12 ordering-2">
            
            {/* Concentric rings revolving */}
            <div className="absolute inset-0 flex items-center justify-center">
              
              {/* Ring 1 - Outer circle (Rotating Dotted SVG) */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute w-[320px] h-[320px] rounded-full border border-dashed border-brand-purple/30"
              />
              
              {/* Ring 2 - Mid circle with custom tracker tick marks */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute w-[260px] h-[260px] rounded-full border border-brand-neon/40 flex items-center justify-center"
              >
                {/* Orbital nodes */}
                <div className="absolute top-0 w-2.5 h-2.5 bg-brand-neon rounded-full shadow-[0_0_8px_#bd34fe]" />
                <div className="absolute bottom-0 w-2.5 h-2.5 bg-brand-purple-light rounded-full shadow-[0_0_8px_#c77dff]" />
              </motion.div>

              {/* Ring 3 - Inner solid ring */}
              <div className="absolute w-[200px] h-[200px] rounded-full border border-brand-purple/40 bg-brand-purple/5" />
            </div>

            {/* Centered Holographic Astronaut Image */}
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 1.5, 0, -1.5, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-56 h-56 rounded-full overflow-hidden border-2 border-brand-neon/50 shadow-[0_0_50px_rgba(112,0,255,0.4)] z-10"
            >
              {/* Interactive cursor scale hover overlay */}
              <div className="absolute inset-0 bg-neutral-950/20 z-10 pointer-events-none mix-blend-overlay" />
              <img
                src={astronautImg}
                alt="Exploring Space Astronaut"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Glowing particle rings tracker styling */}
            <div className="absolute w-64 h-64 border border-brand-purple/25 rounded-full scale-120 animate-ping opacity-15 pointer-events-none" />

          </div>

          {/* RIGHT COLUMN: 2 Callout Cards */}
          <div className="lg:col-span-4 space-y-8 z-10 ordering-3">
            {rightCards.map((card, idx) => (
              <div key={card.title} className="flex items-center gap-4 group">
                
                {/* Block connector element that touches center orbit (visible on desktop only) */}
                <div className="hidden lg:flex items-center">
                  <div className="w-8 h-1 bg-gradient-to-l from-brand-neon/80 to-brand-purple/20" />
                  <div className="w-6 h-3 bg-brand-neon/80 rounded-sm" />
                </div>

                {/* Card Container block */}
                <div className="flex-1 flex flex-col text-left">
                  <div className="p-6 rounded-2xl bg-brand-purple px-6 py-5 text-xs text-white uppercase font-bold tracking-wide shadow-[0_4px_25px_rgba(112,0,255,0.15)] border-r-4 border-brand-neon hover:scale-103 transition-transform duration-300">
                    <h3 className="font-display text-sm font-bold text-white mb-2">{card.title}</h3>
                    <p className="font-sans text-xs text-purple-200 leading-relaxed font-normal capitalize-none normal-case">{card.description}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

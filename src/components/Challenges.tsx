import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { challengesData } from "../data";

export default function Challenges() {
  const scrollToRegister = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("register");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="challenges" className="relative w-full bg-[#050508]/100 py-24 px-6 md:px-12 overflow-hidden border-t border-brand-purple/10">
      
      {/* Background glow vector */}
      <div className="absolute left-0 top-1/3 w-[300px] h-[300px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-5xl w-full z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs sm:text-sm tracking-[0.3em] text-brand-neon font-semibold uppercase">
            CHALLENGES
          </h2>
        </div>

        {/* List of Challenges */}
        <div className="border-t border-gray-800 divide-y divide-gray-800">
          {challengesData.map((challenge, idx) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
              className="group flex flex-col md:flex-row items-start md:items-center justify-between gap-6 py-6 transition-all duration-300 hover:bg-white/[0.02] px-4 md:px-6 rounded-xl"
            >
              {/* Left Column Section: Bracket ID and Thumbnail Image */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 flex-1">
                
                {/* Bracket Counter id, styled with JetBrains Mono */}
                <span className="font-mono text-sm tracking-widest text-brand-neon/80 font-bold min-w-[50px]">
                  [ {challenge.id} ]
                </span>

                {/* Thumbnail Preview Image with hover zoom */}
                <div className="relative w-full sm:w-28 aspect-[16/9] overflow-hidden rounded-lg border border-brand-purple/20 bg-neutral-900 group-hover:border-brand-neon/40 transition-colors shrink-0">
                  <img
                    src={challenge.image}
                    alt={`Thumbnail preview ${challenge.id}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-neutral-950/20 mix-blend-overlay" />
                </div>

                {/* Challenge Description Text */}
                <div className="flex-1 space-y-3">
                  <p className="font-sans text-sm sm:text-base leading-relaxed text-gray-300 font-light group-hover:text-white transition-colors duration-200">
                    {challenge.title}
                  </p>
                  
                  {/* Row 07 Extra Learn More Trigger Button */}
                  {challenge.hasButton && (
                    <div className="pt-1">
                      <button 
                        onClick={scrollToRegister}
                        className="rounded-lg bg-brand-purple px-5 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-brand-neon transition-colors shadow-lg shadow-brand-purple/20"
                      >
                        Learn More
                      </button>
                    </div>
                  )}
                </div>

              </div>

              {/* Right Column Section: Link Arrow Icon with translation effect */}
              <div className="flex items-center self-end md:self-auto shrink-0 md:-mr-2">
                <div className="p-3.5 rounded-full border border-gray-800 group-hover:border-brand-neon/40 bg-neutral-950 text-gray-400 group-hover:text-brand-neon transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

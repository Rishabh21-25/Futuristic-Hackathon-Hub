import React from "react";
import { motion } from "motion/react";
import { GraduationCap, Award, ShieldAlert } from "lucide-react";

export default function About() {
  const cards = [
    {
      title: "Undergraduate Students",
      description: "Open to students currently enrolled in bachelor level tech, science, or design programs.",
      icon: <GraduationCap className="h-6 w-6 text-brand-neon" />,
    },
    {
      title: "Graduate/ Postgraduate Students",
      description: "Tailored for master's degree students focusing on applied research and software engineering.",
      icon: <Award className="h-6 w-6 text-brand-purple-light" />,
    },
    {
      title: "PhD Students / Research Scholars",
      description: "Dedicated to doctoral researchers looking to solve highly intricate industrial-level bottlenecks.",
      icon: <ShieldAlert className="h-6 w-6 text-purple-300" />,
    },
  ];

  const handleApplyClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("register");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="relative w-full bg-[#050508]/95 py-24 px-6 md:px-12 overflow-hidden border-t border-brand-purple/10">
      
      {/* Background glow flares */}
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] bg-brand-purple/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-[350px] h-[350px] bg-brand-neon/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Purple grid/checkerboard side accents from Figma */}
      <div className="absolute left-0 top-[180px] hidden xl:flex flex-col gap-1.5 pointer-events-none opacity-80">
        <div className="flex gap-1.5">
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
        </div>
        <div className="flex gap-1.5">
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
          <div className="w-6 h-4 bg-brand-purple" />
        </div>
        <div className="flex gap-1.5">
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
        </div>
      </div>

      <div className="absolute right-0 top-[180px] hidden xl:flex flex-col gap-1.5 pointer-events-none opacity-80">
        <div className="flex gap-1.5">
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
        </div>
        <div className="flex gap-1.5">
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
          <div className="w-6 h-4 bg-brand-purple" />
        </div>
        <div className="flex gap-1.5">
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
          <div className="w-6 h-4 bg-brand-purple" />
          <div className="w-6 h-4 bg-transparent border border-brand-purple/20" />
        </div>
      </div>

      <div className="relative mx-auto max-w-5xl w-full z-10 flex flex-col items-center text-center">
        
        {/* Section Header */}
        <span className="font-mono text-xs font-semibold tracking-[0.25em] text-brand-neon uppercase">
          About Hackathon
        </span>
        
        <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight">
          Who Can <br /> Participate?
        </h2>

        {/* Central Paragraph Description */}
        <p className="mt-8 max-w-3xl font-sans text-sm sm:text-base leading-relaxed text-gray-300 font-normal">
          Welcome to the Lorem Ipsum Innovation Hackathon, an exhilarating platform designed to foster innovation and creativity in the domain of advanced technology and futuristic solutions. Organized by the National Center for Applied Research and supported by Hack2skill, this hackathon invites undergraduate students, graduate/postgraduate students, and PhD researchers to collaborate and solve critical challenges.
        </p>

        {/* Centered Apply CTA Button */}
        <div className="mt-8">
          <button
            onClick={handleApplyClick}
            id="about-apply-btn"
            className="rounded-full bg-brand-purple px-10 py-3 text-xs font-semibold text-white uppercase tracking-widest shadow-[0_4px_25px_rgba(112,0,255,0.3)] transition-all hover:bg-brand-neon hover:scale-105 active:scale-95"
          >
            Apply Now
          </button>
        </div>

        {/* Categories: Who Can Participate */}
        <div className="mt-12 w-full text-center">
          <span className="font-mono text-[10px] tracking-[0.3em] text-brand-neon uppercase block mb-8">
            WHO CAN PARTICIPATE?
          </span>

          {/* 3 Columns Eligibility Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative py-12 px-6 rounded-xl border border-brand-purple/20 bg-neutral-900/40 backdrop-blur-md flex items-center justify-center min-h-[140px] group hover:border-brand-neon/40 transition-all duration-300 shadow-md"
              >
                {/* Title centered inside box with no desc and no icon */}
                <h3 className="font-display text-sm sm:text-base font-bold text-white transition-colors duration-300 max-w-[200px] leading-relaxed">
                  {card.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Disclaimer Warning label below cards */}
        <div className="mt-10 text-center">
          <p className="font-sans text-xs text-gray-400 italic">
            Note: Working Professionals are not eligible to participate in the hackathon.
          </p>
        </div>

      </div>
    </section>
  );
}

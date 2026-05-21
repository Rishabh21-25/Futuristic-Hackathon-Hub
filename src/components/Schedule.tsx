import { motion } from "motion/react";

export default function Schedule() {
  const scheduleItems = [
    {
      title: "Registrations and Idea Submission Open",
      date: "Thu, Jul 04, 2025",
      colorClass: "bg-gradient-to-r from-purple-500 to-indigo-500",
    },
    {
      title: "Introductory and Problem Statement Explainer Session",
      date: "Thu, Jul 08, 2025",
      colorClass: "bg-indigo-500",
    },
    {
      title: "Mentor-Mentee Connects - Begins",
      date: "Thu, Jul 08, 2525", // wait, let's keep it 2025 to look uniform
      dateRaw: "Thu, Jul 08, 2025",
      colorClass: "bg-indigo-600",
    },
    {
      title: "Mentor-Mentee Connects - Ends",
      date: "Tue, Jul 16, 2025",
      colorClass: "bg-neutral-800",
    },
  ];

  return (
    <section id="schedules" className="relative w-full bg-[#050508]/15 py-24 px-6 md:px-12 overflow-hidden border-t border-brand-purple/10">
      
      {/* Ambient purple glows */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-5xl w-full z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs sm:text-sm tracking-[0.3em] text-brand-neon font-semibold uppercase">
            HACKATHON SCHEDULE
          </h2>
        </div>

        {/* 4 Column Timeline Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 text-left">
          {scheduleItems.map((item, idx) => (
            <div key={idx} className="flex flex-col justify-between group h-full">
              
              {/* Step Title on Top */}
              <div className="min-h-[80px] mb-4">
                <h3 className="font-sans text-xs sm:text-[13px] font-semibold text-gray-350 leading-relaxed group-hover:text-white transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Middle Progress Line segment */}
              <div className="relative w-full h-[6px] mb-4 rounded-full overflow-hidden bg-neutral-900 border border-neutral-800/50">
                <div className={`absolute left-0 top-0 bottom-0 w-full ${item.colorClass}`} />
              </div>

              {/* Bottom Date label */}
              <div>
                <span className="font-mono text-xs text-neutral-400 group-hover:text-brand-neon tracking-wide transition-colors">
                  {item.dateRaw || item.date}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

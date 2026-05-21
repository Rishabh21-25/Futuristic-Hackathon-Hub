import { motion } from "motion/react";
import { MessageSquareCode, Award } from "lucide-react";

export default function Rewards() {
  const rewards = [
    {
      title: "Mentorship from Experts",
      description: "Work under the guidance of domain professionals and technology mentors.",
      icon: <MessageSquareCode className="h-6 w-6 text-brand-neon" />,
    },
    {
      title: "Recognition and Internship Opportunities",
      description: "Outstanding performers may receive offers for internships or collaboration opportunities.",
      icon: <Award className="h-6 w-6 text-brand-purple-light" />,
    },
  ];

  return (
    <section id="rewards" className="relative w-full bg-[#050508]/100 py-24 px-6 md:px-12 overflow-hidden border-t border-brand-purple/10">
      
      {/* Abstract backdrop glows */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-purple/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-5xl w-full z-10 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs sm:text-sm tracking-[0.3em] text-brand-neon font-semibold uppercase">
            REWARDS AND BENEFITS
          </h2>
        </div>

        {/* Two Columns Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {rewards.map((reward, idx) => (
            <motion.div
              key={reward.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative p-8 rounded-xl border border-brand-purple/20 bg-neutral-900/40 backdrop-blur-md transition-all duration-300"
            >
              <div className="flex flex-col items-start gap-4">
                {/* Details labels */}
                <div className="space-y-3 text-left">
                  <h3 className="font-display text-sm sm:text-base font-bold tracking-wide text-white">
                    {reward.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                    {reward.description}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

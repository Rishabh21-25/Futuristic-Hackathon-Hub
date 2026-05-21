import { motion } from "motion/react";
import { UserPlus, Users, Target, Rocket, CheckCircle } from "lucide-react";

export default function HowToParticipate() {
  const steps = [
    {
      id: "01",
      title: "Register for Hackathon",
      desc: "Sign up now to participate in the hackathon.",
      icon: <UserPlus className="h-5 w-5 text-brand-neon" />,
    },
    {
      id: "02",
      title: "Form Your Teams",
      desc: "Collaborate with like-minded individuals to form teams.",
      icon: <Users className="h-5 w-5 text-brand-purple-light" />,
    },
    {
      id: "03",
      title: "Choose a Challenge",
      desc: "Select from our list of complex real-world challenges.",
      icon: <Target className="h-5 w-5 text-purple-300" />,
    },
    {
      id: "04",
      title: "Innovate & Develop",
      desc: "Work on your solutions with premium mentor oversight.",
      icon: <Rocket className="h-5 w-5 text-purple-400" />,
    },
    {
      id: "05",
      title: "Submit Your Solution",
      desc: "Present your completed build to our expert jury.",
      icon: <CheckCircle className="h-5 w-5 text-brand-neon" />,
    },
  ];

  return (
    <section id="how-to-participate" className="relative w-full bg-[#050508]/95 py-20 px-6 md:px-12 overflow-hidden border-t border-brand-purple/10">
      
      {/* Background glow flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-brand-purple/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative mx-auto max-w-6xl w-full z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-mono text-xs sm:text-sm tracking-[0.3em] text-brand-neon font-semibold uppercase">
            HOW TO PARTICIPATE?
          </h2>
        </div>

        {/* Horizontal grid container (5 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative p-5 rounded-xl border border-brand-purple/15 bg-neutral-900/40 backdrop-blur-sm flex flex-col items-start gap-4 hover:border-brand-neon/30 hover:bg-neutral-900/60 transition-all duration-300 md:min-h-[200px]"
            >
              {/* Sequential badge element on card */}
              <span className="absolute top-4 right-4 font-mono text-[10px] font-bold text-gray-500 hover:text-brand-neon transition-colors">
                [{step.id}]
              </span>

              {/* Icon placeholder wrapped in circular indicator */}
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-purple/10 border border-brand-purple/20">
                {step.icon}
              </div>

              {/* Step info labels */}
              <div className="space-y-1">
                <h3 className="font-display text-sm font-semibold tracking-wide text-white">
                  {step.title}
                </h3>
                <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { faqData } from "../data";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("01");

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="relative w-full bg-[#050508]/95 py-24 px-6 md:px-12 overflow-hidden border-t border-brand-purple/10">
      
      {/* Soft background glow */}
      <div className="absolute left-0 bottom-0 w-[400px] h-[300px] bg-brand-neon/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-4xl w-full z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs sm:text-sm tracking-[0.3em] text-brand-neon font-semibold uppercase">
            FAQ
          </h2>
        </div>

        {/* Clean Line Accordion List */}
        <div className="border-t border-neutral-800 text-left">
          {faqData.map((item) => {
            const isOpen = item.id === openId;

            return (
              <div
                key={item.id}
                className="border-b border-neutral-800 transition-colors duration-300"
              >
                {/* Trigger Button Row */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full flex items-center justify-between py-6 gap-4 text-left focus:outline-hidden"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4">
                    {/* Numbering */}
                    <span className="font-mono text-xs font-bold text-brand-neon pr-2">
                      {item.id}
                    </span>
                    <span className="font-sans font-medium text-sm sm:text-base text-gray-200 hover:text-white transition-colors leading-snug">
                      {item.question}
                    </span>
                  </div>

                  {/* Toggle Indicator icon (Plain text style plus/minus) */}
                  <div className="text-gray-400 group-hover:text-white transition-colors shrink-0">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                {/* Collapsible Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-8">
                        <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

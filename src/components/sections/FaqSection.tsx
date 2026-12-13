import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/productData.ts';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';
import { AnimatedContent, BlurText } from '../reactbits/index.ts';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const reduced = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      data-nav-theme="light"
      className="scroll-mt-24 bg-white text-[#0A0A0A] py-20 sm:py-28 border-b border-[#E6E6E6]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <AnimatedContent className="lg:col-span-4 space-y-4">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#686868] font-medium">
              11 · Questions &amp; Clarity
            </p>
            <h2 className="text-[32px] leading-[1.12] sm:text-[40px] font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance">
              Frequently asked questions.
            </h2>
            <BlurText
              text="Straightforward answers reflecting how Mergin currently operates, what requires configured credentials, and what stays under your control."
              className="text-[15px] leading-[1.65] text-[#686868]"
              animateBy="block"
            />
          </AnimatedContent>

          <AnimatedContent delay={0.08} className="lg:col-span-8 border-t border-[#E6E6E6]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;
              return (
                <div key={item.id} className="border-b border-[#E6E6E6]">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="text-[12px] text-[#929292] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-[17px] sm:text-[18px] font-medium tracking-[-0.015em] text-[#0A0A0A] group-hover:text-[#333333] transition-colors">
                          {item.question}
                        </span>
                      </div>

                      <span className="w-8 h-8 rounded-lg border border-[#E6E6E6] flex items-center justify-center shrink-0 text-[#0A0A0A] group-hover:border-[#0A0A0A] transition-colors">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pl-8 sm:pl-9 pr-4 sm:pr-12 pb-6 text-[15px] leading-[1.7] text-[#686868]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

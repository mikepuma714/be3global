"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    number: "01",
    be: "BE",
    word: "Empowered",
    description:
      "Every company we build puts the tools, technology, and leverage you need directly in your hands, enabling you to operate at a level that was never accessible before.",
  },
  {
    number: "02",
    be: "BE",
    word: "Educated",
    description:
      "We believe knowledge is the greatest competitive advantage. Everything we create is built to help agents, brokers, and business owners grow smarter every single day.",
  },
  {
    number: "03",
    be: "BE",
    word: "Encouraged",
    description:
      "Behind every BE3 company is a community and a culture that refuses to let you settle. The support, the belief, and the accountability that fuel real careers.",
  },
];

export function BE3ManifestoSection() {
  return (
    <section className="relative overflow-hidden border-t border-lime/20 bg-ink py-24 sm:py-32">
      {/* Subtle lime glow at the top edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-48 w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/10 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
            <span className="h-px w-8 bg-lime/40" />
            The Foundation of Everything We Build
            <span className="h-px w-8 bg-lime/40" />
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            <span className="lime-text">BE3</span> stands for three commitments
            <br className="hidden sm:block" /> we make to every person we serve.
          </h2>
        </motion.div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.word}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: i * 0.15, ease: "easeOut" }}
              className="group relative"
            >
              {/* Ghost numeral */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-4 right-0 select-none font-display text-[7rem] font-bold leading-none text-lime/5 transition-colors duration-500 group-hover:text-lime/10"
              >
                {pillar.number}
              </span>

              <div className="relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-lime/25">
                {/* BE + Word */}
                <div className="mb-5">
                  <p className="font-display text-4xl font-bold leading-none sm:text-5xl">
                    <span className="lime-text">{pillar.be}</span>
                    <br />
                    <span className="text-white">{pillar.word}</span>
                  </p>
                </div>

                {/* Divider */}
                <div className="mb-5 h-px w-10 bg-lime/40" />

                <p className="text-sm leading-relaxed text-stone-400">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { companies } from "@/lib/companies";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/5 bg-ink py-20"
    >
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            Let&apos;s build something{" "}
            <span className="gold-text">legendary.</span>
          </h2>
          <p className="mt-4 text-base text-stone-400">
            Whether you&apos;re an agent, a broker, or a business owner — there&apos;s
            a BE3 company built for you. Reach out and we&apos;ll point you to the
            right team.
          </p>
          <a
            href="mailto:hello@be3global.com"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-7 py-3.5 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-ink"
          >
            hello@be3global.com
          </a>
        </motion.div>

        <div className="grid grid-cols-2 gap-8 border-t border-white/5 pt-12 sm:grid-cols-4">
          {companies.map((company) => (
            <div key={company.id}>
              <h4 className="mb-1 font-display text-sm font-bold text-white">
                {company.name}
              </h4>
              <p className="mb-3 text-xs text-stone-500">{company.tagline}</p>
              <a
                href={company.href}
                target={company.external ? "_blank" : undefined}
                rel={company.external ? "noopener noreferrer" : undefined}
                className="text-xs font-medium text-stone-400 transition-colors hover:text-gold"
              >
                {company.external ? "Visit site →" : "Explore →"}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <Logo />
          <p className="text-xs text-stone-500">
            © {year} BE3 Global. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

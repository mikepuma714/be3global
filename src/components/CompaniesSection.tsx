"use client";

import { motion } from "framer-motion";
import { companies } from "@/lib/companies";
import { CompanyCard } from "./CompanyCard";

export function CompaniesSection() {
  return (
    <section id="companies" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Our Companies
          </span>
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            One family. Four brands building{" "}
            <span className="gold-text">what&apos;s next.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-400">
            BE3 Global brings together a top-ranked real estate brokerage and a
            suite of AI companies — each pushing its industry forward. Explore
            the brands below to connect with the right team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {companies.map((company, i) => (
            <CompanyCard key={company.id} company={company} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

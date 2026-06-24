"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formsubmit.co/ajax/MikePuma@getempowerai.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="w-full max-w-2xl"
    >
      {status === "success" ? (
        <div className="rounded-2xl border border-lime/30 bg-lime/5 p-10 text-center">
          <div className="mb-3 text-3xl">✓</div>
          <h3 className="font-display text-xl font-bold text-white">
            Message received.
          </h3>
          <p className="mt-2 text-sm text-stone-400">
            We&apos;ll be in touch shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* FormSubmit config */}
          <input type="hidden" name="_subject" value="New inquiry from BE3 Global website" />
          <input type="hidden" name="_cc" value="Developers@getempowerai.com" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-400">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-stone-600 outline-none transition-colors focus:border-lime/50 focus:bg-white/[0.06]"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-400">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="your@email.com"
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-stone-600 outline-none transition-colors focus:border-lime/50 focus:bg-white/[0.06]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="company" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-400">
              Company / Role <span className="text-stone-600">(optional)</span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Where do you work?"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-stone-600 outline-none transition-colors focus:border-lime/50 focus:bg-white/[0.06]"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-400">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell us what you're looking for..."
              className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-stone-600 outline-none transition-colors focus:border-lime/50 focus:bg-white/[0.06]"
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-red-400">
              Something went wrong. Please try again or email us directly at{" "}
              <a href="mailto:Developers@getempowerai.com" className="underline">
                Developers@getempowerai.com
              </a>
              .
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-lime px-8 py-3.5 text-sm font-semibold text-ink transition-all hover:scale-[1.02] disabled:opacity-60 sm:w-auto"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
        </form>
      )}
    </motion.div>
  );
}

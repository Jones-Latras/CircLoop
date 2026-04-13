"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, FileText, Mail, Send } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!email) {
      return;
    }

    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <footer className="relative">
      <section
        aria-labelledby="footer-cta-title"
        className="relative overflow-hidden py-section-sm md:py-section"
      >
        <div className="section-divider mb-20" />

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/5 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <motion.h2
            id="footer-cta-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 text-3xl font-bold sm:text-4xl md:text-5xl"
          >
            Join the <span className="gradient-text">Circular Economy</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mb-8 max-w-lg text-ash"
          >
            Be the first to know when CircLoop launches in Caraga. Get updates
            on our progress and early access.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="flex-1 rounded-xl border border-surface-border bg-surface px-4 py-3 text-sm text-offwhite placeholder:text-ash/50 focus:border-teal/50 focus:outline-none"
              required
            />
            <Button type="submit" variant="primary" size="md">
              <Send size={16} />
              Notify Me
            </Button>
          </motion.form>

          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-sm text-teal"
            >
              You&apos;re on the list. We&apos;ll keep you posted.
            </motion.p>
          )}
        </div>
      </section>

      <div className="border-t border-surface-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-teal/30 bg-teal/20">
              <span className="text-xs font-bold text-teal">CL</span>
            </div>
            <span className="font-display text-lg font-bold text-offwhite">
              Circ<span className="text-teal">Loop</span>
            </span>
            <span className="ml-2 hidden text-xs text-ash sm:inline">
              Turning Caraga&apos;s waste into opportunity
            </span>
          </div>

          <nav aria-label="Footer links" className="flex items-center gap-6">
            <a
              href="#"
              className="flex items-center gap-1.5 text-xs text-ash transition-colors hover:text-teal"
            >
              <Code2 size={14} />
              GitHub
            </a>
            <a
              href="#"
              className="flex items-center gap-1.5 text-xs text-ash transition-colors hover:text-teal"
            >
              <FileText size={14} />
              Proposal
            </a>
            <a
              href="#"
              className="flex items-center gap-1.5 text-xs text-ash transition-colors hover:text-teal"
            >
              <Mail size={14} />
              Contact
            </a>
          </nav>

          <p className="text-xs text-ash/50">
            Built for Hackathon 2026 | Caraga Region, Philippines
          </p>
        </div>
      </div>
    </footer>
  );
}

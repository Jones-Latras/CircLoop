"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";

const techStack = [
  {
    category: "Frontend",
    items: [
      { name: "React", description: "Component-based UI with fast rendering", code: "UI" },
      { name: "Next.js", description: "App Router and optimized rendering", code: "APP" },
      { name: "Tailwind CSS", description: "Utility-first styling system", code: "CSS" },
    ],
  },
  {
    category: "AI Layer",
    items: [
      { name: "Claude API", description: "Matching, predictions, and insights", code: "LLM" },
      { name: "Google Vision", description: "Waste image classification", code: "CV" },
      { name: "TensorFlow.js", description: "Client-side ML experiments", code: "ML" },
    ],
  },
  {
    category: "Infrastructure",
    items: [
      { name: "Supabase", description: "Postgres, auth, and realtime data", code: "DB" },
      { name: "Leaflet.js", description: "Interactive Caraga map overlays", code: "MAP" },
      { name: "Vercel", description: "Global deployment and hosting", code: "DEPLOY" },
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="tech"
      aria-labelledby="tech-title"
      className="relative py-section-sm md:py-section"
    >
      <div className="section-divider mb-20" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <SectionLabel>Technology</SectionLabel>
          <h2
            id="tech-title"
            className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl"
          >
            Built on <span className="gradient-text">Proven Technology</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ash">
            Every layer of CircLoop is built with battle-tested, scalable
            open-source technologies that fit a hackathon-speed deployment path.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {techStack.map((column, columnIndex) => (
            <motion.div
              key={column.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: columnIndex * 0.15 }}
            >
              <h3 className="mb-6 border-b border-surface-border pb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ash">
                {column.category}
              </h3>
              <div className="space-y-4">
                {column.items.map((item) => (
                  <div key={item.name} className="group flex items-start gap-3">
                    <span className="mt-0.5 text-xs font-semibold text-teal">
                      {item.code}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-offwhite transition-colors group-hover:text-teal">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-ash">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

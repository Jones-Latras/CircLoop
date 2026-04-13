"use client";

import { motion } from "framer-motion";
import { Handshake, Leaf, TrendingDown } from "lucide-react";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import SectionLabel from "@/components/ui/SectionLabel";

const impacts = [
  {
    icon: TrendingDown,
    value: 40,
    suffix: "%",
    title: "Landfill Reduction",
    description:
      "Projected decrease in recyclable materials reaching Caraga landfills within the first year of full deployment.",
    color: "text-teal",
    bgColor: "bg-teal/10",
    borderColor: "border-teal/20",
  },
  {
    icon: Leaf,
    value: 2800,
    suffix: " tons",
    title: "CO2 Savings",
    description:
      "Estimated annual carbon emissions avoided by redirecting waste to proper recycling and composting channels.",
    color: "text-amber",
    bgColor: "bg-amber/10",
    borderColor: "border-amber/20",
  },
  {
    icon: Handshake,
    value: 150,
    suffix: "+",
    title: "New Partnerships",
    description:
      "Projected connections between waste generators, recyclers, composters, and manufacturers across all 5 provinces.",
    color: "text-blue",
    bgColor: "bg-blue/10",
    borderColor: "border-blue/20",
  },
];

export default function Impact() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-title"
      className="relative py-section-sm md:py-section"
    >
      <div className="section-divider mb-20" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <SectionLabel color="amber">Projected Impact</SectionLabel>
          <h2
            id="impact-title"
            className="mt-4 text-3xl font-display font-bold sm:text-4xl md:text-5xl"
          >
            What CircLoop Could <span className="gradient-text">Achieve</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ash">
            Aligned with Caraga&apos;s Regional Development Plan for sustainable
            waste management and circular economy growth.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {impacts.map((impact, index) => (
            <motion.div
              key={impact.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`rounded-2xl border bg-surface/60 p-8 text-center transition-all duration-300 hover:bg-surface-raised/80 ${impact.borderColor}`}
            >
              <div
                className={`mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border ${impact.bgColor} ${impact.borderColor}`}
              >
                <impact.icon size={24} className={impact.color} />
              </div>
              <div
                className={`mb-2 text-4xl font-display font-extrabold md:text-5xl ${impact.color}`}
              >
                <AnimatedNumber value={impact.value} suffix={impact.suffix} />
              </div>
              <h3 className="mb-2 text-lg font-display font-bold text-offwhite">
                {impact.title}
              </h3>
              <p className="text-sm leading-relaxed text-ash">
                {impact.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

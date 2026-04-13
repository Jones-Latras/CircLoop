"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import { Leaf, TrendingDown, Handshake } from "lucide-react";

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
    title: "CO₂ Savings",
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
    <section id="impact" className="py-section-sm md:py-section relative">
      <div className="section-divider mb-20" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel color="amber">Projected Impact</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-4">
            What CircLoop Could{" "}
            <span className="gradient-text">Achieve</span>
          </h2>
          <p className="text-ash mt-4 max-w-xl mx-auto">
            Aligned with Caraga&apos;s Regional Development Plan for sustainable
            waste management and circular economy growth.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {impacts.map((impact, i) => (
            <motion.div
              key={impact.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`p-8 rounded-2xl bg-surface/60 border ${impact.borderColor} hover:bg-surface-raised/80 transition-all duration-300 text-center`}
            >
              <div
                className={`w-14 h-14 rounded-2xl ${impact.bgColor} border ${impact.borderColor} flex items-center justify-center mx-auto mb-6`}
              >
                <impact.icon size={24} className={impact.color} />
              </div>
              <div className={`text-4xl md:text-5xl font-display font-extrabold ${impact.color} mb-2`}>
                <AnimatedNumber
                  value={impact.value}
                  suffix={impact.suffix}
                />
              </div>
              <h3 className="text-lg font-display font-bold text-offwhite mb-2">
                {impact.title}
              </h3>
              <p className="text-sm text-ash leading-relaxed">
                {impact.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

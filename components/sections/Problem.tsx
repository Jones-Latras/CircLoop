"use client";

import { motion } from "framer-motion";
import { Factory, MapPin, Trash2, UtensilsCrossed } from "lucide-react";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import SectionLabel from "@/components/ui/SectionLabel";

const stats = [
  {
    value: 73,
    suffix: "%",
    label: "of recyclables end up in landfills",
    icon: Trash2,
  },
  {
    value: 840,
    suffix: " tons",
    label: "of food waste per month in Caraga",
    icon: UtensilsCrossed,
  },
  {
    value: 67,
    suffix: "",
    label: "municipalities with no centralized tracking",
    icon: MapPin,
  },
  {
    value: 85,
    suffix: "%",
    label: "of SMEs unconnected to recyclers",
    icon: Factory,
  },
];

const problems = [
  {
    title: "No Centralized System",
    description:
      "Waste generators have no way to connect with recyclers or buyers. Valuable materials go straight to landfill.",
    module: 2,
    color: "border-blue/30",
  },
  {
    title: "Food Waste Crisis",
    description:
      "Restaurant and household food waste ends up in landfills instead of farms, composting sites, or biogas facilities.",
    module: 3,
    color: "border-amber/30",
  },
  {
    title: "Geographic Mismatches",
    description:
      "Recyclable materials like scrap metal go untapped because supply and demand are split across municipalities.",
    module: 1,
    color: "border-teal/30",
  },
  {
    title: "Blind Governance",
    description:
      "LGUs lack real-time visibility into material flows, making evidence-based waste policy difficult.",
    module: 4,
    color: "border-purple/30",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: index * 0.1 },
  }),
};

export default function Problem() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="relative py-section-sm md:py-section"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel>The Problem</SectionLabel>
        <h2
          id="problem-title"
          className="mb-16 mt-4 text-3xl font-bold sm:text-4xl md:text-5xl"
        >
          Caraga&apos;s Waste Crisis -
          <br />
          <span className="text-ash">By the Numbers</span>
        </h2>

        <div className="mb-20 grid grid-cols-2 gap-6 md:gap-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={index}
              className="group"
            >
              <div className="mb-3 flex items-center gap-3">
                <stat.icon size={18} className="text-teal opacity-60" />
              </div>
              <div className="mb-2 text-4xl font-extrabold text-offwhite md:text-5xl">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm leading-relaxed text-ash">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={index}
              className={`rounded-2xl border bg-surface/60 p-6 transition-all duration-300 hover:bg-surface-raised/80 md:p-8 ${problem.color}`}
            >
              <div className="mb-3 text-xs font-medium uppercase tracking-wider text-ash">
                Module {problem.module} solution
              </div>
              <h3 className="mb-2 text-xl font-bold text-offwhite">
                {problem.title}
              </h3>
              <p className="text-sm leading-relaxed text-ash">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

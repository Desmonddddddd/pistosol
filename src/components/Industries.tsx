"use client";

import { motion } from "framer-motion";
import {
  Landmark,
  HeartPulse,
  ShoppingCart,
  GraduationCap,
  Factory,
  Truck,
  Building2,
  Monitor,
} from "lucide-react";
import { INDUSTRIES } from "@/data/content";

const ICON_MAP: Record<string, React.ElementType> = {
  Landmark,
  HeartPulse,
  ShoppingCart,
  GraduationCap,
  Factory,
  Truck,
  Building2,
  Monitor,
};

export default function Industries() {
  return (
    <section id="industries" className="py-20 sm:py-28 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-bold text-accent uppercase tracking-widest">
            Industries
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Sectors We <span className="gradient-text">Serve</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Our consultants bring domain-specific expertise across 8+ industries,
            ensuring every solution is tailored to your sector&apos;s unique challenges.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {INDUSTRIES.map((industry, i) => {
            const Icon = ICON_MAP[industry.icon];
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-card border border-border-color rounded-xl p-5 text-center card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors">
                  {Icon && <Icon className="w-6 h-6 text-accent" />}
                </div>
                <p className="text-sm font-semibold text-white">{industry.name}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

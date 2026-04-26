"use client";

import { motion } from "framer-motion";
import { Target, Zap, Award, RefreshCw } from "lucide-react";
import { WHY_US } from "@/data/content";

const ICON_MAP: Record<string, React.ElementType> = {
  Target,
  Zap,
  Award,
  RefreshCw,
};

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-bold text-accent uppercase tracking-widest">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Why <span className="gradient-text">Pistosol?</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            We don&apos;t just consult — we partner. Pistosol brings together deep
            technical expertise, industry knowledge, and a talent network that
            helps businesses move faster and smarter.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US.map((item, i) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-bg border border-border-color rounded-2xl p-6 text-center card-hover"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  {Icon && <Icon className="w-7 h-7 text-accent" />}
                </div>
                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

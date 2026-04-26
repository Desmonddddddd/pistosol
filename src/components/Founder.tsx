"use client";

import { motion } from "framer-motion";
import { User, CheckCircle, Quote } from "lucide-react";
import { FOUNDER } from "@/data/content";

export default function Founder() {
  return (
    <section id="founder" className="py-20 sm:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-bold text-accent uppercase tracking-widest">
            Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Meet the <span className="gradient-text">Founder</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center max-w-5xl mx-auto">
          {/* Photo placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-accent/10 to-accent-secondary/10 border border-border-color flex items-center justify-center">
              <User className="w-24 h-24 text-accent/20" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-bg border border-border-color rounded-xl px-4 py-3">
              <p className="text-xs text-muted uppercase tracking-wider">Experience</p>
              <p className="text-2xl font-black gradient-text">7+ Years</p>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-1">
              {FOUNDER.name}
            </h3>
            <p className="text-accent font-semibold text-sm mb-1">{FOUNDER.title}</p>
            <p className="text-xs text-muted uppercase tracking-wider mb-6">
              {FOUNDER.experience}
            </p>

            <p className="text-muted leading-relaxed mb-6">{FOUNDER.bio}</p>

            {/* Quote */}
            <div className="bg-bg border border-border-color rounded-xl p-5 mb-6 relative">
              <Quote className="w-6 h-6 text-accent/20 absolute top-4 right-4" />
              <p className="text-sm text-white italic leading-relaxed">
                &ldquo;{FOUNDER.quote}&rdquo;
              </p>
            </div>

            {/* Highlights */}
            <ul className="space-y-2.5">
              {FOUNDER.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-sm text-white">
                  <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

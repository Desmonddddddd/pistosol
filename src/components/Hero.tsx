"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient noise-overlay overflow-hidden">
      {/* Animated orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent-secondary/5 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">
            Technology Consulting &amp; Staffing
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6"
        >
          <span className="text-white">Build Smarter.</span>
          <br />
          <span className="gradient-text">Scale Faster.</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg sm:text-xl text-muted font-light max-w-2xl mx-auto mb-10"
        >
          Pistosol Solutions delivers end-to-end technology consulting and
          staffing services — helping businesses modernize, automate, and grow
          with the right technology and the right talent.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent to-accent-secondary text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:shadow-xl hover:shadow-accent/30 transition-all hover:scale-105"
          >
            Our Services
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#staffing"
            className="px-8 py-4 border border-border-color text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:border-accent/50 hover:bg-card transition-all"
          >
            Staffing Solutions
          </a>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-16 text-xs text-muted uppercase tracking-widest"
        >
          <span>Cloud</span>
          <span className="w-1 h-1 rounded-full bg-accent" />
          <span>DevOps</span>
          <span className="w-1 h-1 rounded-full bg-accent" />
          <span>AI/ML</span>
          <span className="w-1 h-1 rounded-full bg-accent" />
          <span>Cybersecurity</span>
          <span className="w-1 h-1 rounded-full bg-accent" />
          <span>Staffing</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-muted hover:text-accent transition-colors">
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { FileText, UserCheck, Users, UserPlus, Check } from "lucide-react";
import { STAFFING_SERVICES } from "@/data/content";

const ICON_MAP: Record<string, React.ElementType> = {
  FileText,
  UserCheck,
  Users,
  UserPlus,
};

export default function Staffing() {
  return (
    <section id="staffing" className="py-20 sm:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-bold text-accent uppercase tracking-widest">
            Talent Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Staffing <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Finding the right tech talent is hard. We make it easy. Whether you
            need one developer or an entire team, Pistosol delivers vetted
            professionals who hit the ground running.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {STAFFING_SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-bg border border-border-color rounded-2xl p-6 sm:p-8 card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  {Icon && <Icon className="w-6 h-6 text-accent" />}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                <p className="text-sm text-muted leading-relaxed mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

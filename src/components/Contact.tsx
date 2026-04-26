"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Phone, Mail, MapPin, ChevronDown } from "lucide-react";
import { COMPANY_INFO } from "@/data/content";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-bold text-accent uppercase tracking-widest">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Start a <span className="gradient-text">Conversation</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Tell us about your project or staffing needs. Our team will get back
            to you within 24 hours with a tailored proposal.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {sent ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-card border border-border-color rounded-2xl p-10 text-center"
              >
                <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Thank You!
                </h3>
                <p className="text-sm text-muted">
                  We&apos;ve received your enquiry and will get back to you within 24
                  hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-border-color rounded-2xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-bg border border-border-color rounded-xl text-sm text-white placeholder:text-muted/60 focus:outline-none focus:border-accent"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full px-4 py-3 bg-bg border border-border-color rounded-xl text-sm text-white placeholder:text-muted/60 focus:outline-none focus:border-accent"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 bg-bg border border-border-color rounded-xl text-sm text-white placeholder:text-muted/60 focus:outline-none focus:border-accent"
                  />
                  <div className="relative">
                    <select
                      required
                      className="w-full px-4 py-3 bg-bg border border-border-color rounded-xl text-sm text-white appearance-none focus:outline-none focus:border-accent"
                    >
                      <option value="">Service Needed</option>
                      <option>Cloud & Infrastructure</option>
                      <option>Custom Software Development</option>
                      <option>Data & Analytics</option>
                      <option>Cybersecurity</option>
                      <option>DevOps & Automation</option>
                      <option>AI & Machine Learning</option>
                      <option>Staffing — Contract</option>
                      <option>Staffing — Permanent</option>
                      <option>Staffing — Dedicated Team</option>
                      <option>Other</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project or requirements..."
                  className="w-full px-4 py-3 bg-bg border border-border-color rounded-xl text-sm text-white placeholder:text-muted/60 focus:outline-none focus:border-accent resize-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-accent to-accent-secondary text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Send Enquiry
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-card border border-border-color rounded-2xl p-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                Contact Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted uppercase tracking-wider">Phone</p>
                    <p className="text-sm text-white">{COMPANY_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted uppercase tracking-wider">Email</p>
                    <p className="text-sm text-white">{COMPANY_INFO.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted uppercase tracking-wider">Location</p>
                    <p className="text-sm text-white">{COMPANY_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border-color rounded-2xl p-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                Office Hours
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Mon – Fri</span>
                  <span className="text-white">9:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Saturday</span>
                  <span className="text-white">10:00 AM – 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Sunday</span>
                  <span className="text-white">Closed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

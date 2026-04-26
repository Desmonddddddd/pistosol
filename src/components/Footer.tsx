"use client";

import { Layers, Camera, Globe, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border-color">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                Pisto<span className="gradient-text">sol</span>
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-4">
              {COMPANY_INFO.description.slice(0, 120)}...
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-bg border border-border-color flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 transition-colors">
                <Camera className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-bg border border-border-color flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-bg border border-border-color flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted hover:text-accent transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#services" className="text-sm text-muted hover:text-accent transition-colors">Cloud & Infrastructure</a></li>
              <li><a href="#services" className="text-sm text-muted hover:text-accent transition-colors">Custom Development</a></li>
              <li><a href="#services" className="text-sm text-muted hover:text-accent transition-colors">Data & Analytics</a></li>
              <li><a href="#services" className="text-sm text-muted hover:text-accent transition-colors">DevOps & Automation</a></li>
              <li><a href="#staffing" className="text-sm text-muted hover:text-accent transition-colors">Staffing Solutions</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span className="text-sm text-muted">{COMPANY_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span className="text-sm text-muted">{COMPANY_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span className="text-sm text-muted">{COMPANY_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border-color py-5">
        <p className="text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "../header/Logo";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-100 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-neutral-800/80">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <Logo inverted />
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              A digital product, software engineering, and AI studio turning bold
              visions into resilient, minimalist web platforms and enterprise
              systems.
            </p>
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-neutral-400 border border-neutral-800 rounded-full px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Available for new projects
            </div>
          </div>

          {/* Studio Links */}
          <div className="md:col-span-2 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Studio
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/our-work" className="text-neutral-300 hover:text-white transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/aboutus" className="text-neutral-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities Links */}
          <div className="md:col-span-2 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Capabilities
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/services/website-design"
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  Website Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/web-app-development"
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  Web App Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/software-development"
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  Software Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-app-development"
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <a
                  href="mailto:info@trikoninnovations.com"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  info@trikoninnovations.com
                  <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" />
                </a>
              </li>
              <li>
                <a
                  href="tel:+9779704528366"
                  className="hover:text-white transition-colors"
                >
                  +977-9704528366
                </a>
              </li>
              <li className="text-neutral-400 leading-relaxed">
                Attarkhel, Jorpati
                <br />
                Gokarneshowr, Kathmandu
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500 font-mono">
          <p>© {new Date().getFullYear()} Trikon Innovations. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>MON–FRI · 9:00 AM – 6:00 PM</span>
            <Link href="/contactus" className="text-neutral-300 hover:text-white transition-colors">
              Get in touch →
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

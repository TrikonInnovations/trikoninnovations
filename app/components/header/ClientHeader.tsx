"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ContactUs from "./ContactUs";
import Logo from "./Logo";

const navItems = [
  { name: "Work", path: "/our-work" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/aboutus" },
];

function ClientHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative px-3.5 py-2 text-sm transition-colors rounded-full ${
                    active
                      ? "text-neutral-950 font-medium bg-neutral-100"
                      : "text-neutral-600 hover:text-neutral-950 hover:bg-neutral-50"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <ContactUs />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-neutral-200 text-neutral-800 hover:bg-neutral-100 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-6 space-y-2">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-xl text-base transition-colors ${
                pathname === "/"
                  ? "bg-neutral-100 text-neutral-950 font-medium"
                  : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
              }`}
            >
              Home
            </Link>
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base transition-colors ${
                    active
                      ? "bg-neutral-100 text-neutral-950 font-medium"
                      : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-4 mt-2 border-t border-neutral-200">
              <ContactUs fullWidth onClick={() => setIsOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default ClientHeader;

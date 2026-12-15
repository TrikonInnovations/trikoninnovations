"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import ContactusForm from "../ContactusForm";
import { getServiceCards } from "@/app/services/services-data";

const selectedWork = [
  {
    index: "01",
    category: "RAG · AI",
    title: "RAG-Powered Knowledge Assistant",
    summary:
      "Enterprise search and Q&A grounded in private company documents with citation-backed answers.",
    specs: ["Semantic Search", "Multi-source RAG", "Citation Engine"],
    href: "/our-work",
  },
  {
    index: "02",
    category: "RAG · LLM",
    title: "Smart Document Chat",
    summary:
      "Conversational interface for contracts, PDFs, and compliance runbooks with full audit trails.",
    specs: ["PDF Ingestion", "Context-Aware AI", "Audit Trail"],
    href: "/our-work",
  },
  {
    index: "03",
    category: "ERP · PLATFORM",
    title: "Enterprise ERP Suite",
    summary:
      "Unified operations platform covering finance, inventory, procurement, HR, and manufacturing.",
    specs: ["Finance & Payroll", "Supply Chain", "Compliance"],
    href: "/our-work",
  },
  {
    index: "04",
    category: "ANALYTICS · BI",
    title: "Unified Business Dashboard",
    summary:
      "Real-time KPI telemetry, sales intelligence, and role-based executive reporting.",
    specs: ["Live Telemetry", "Custom Reports", "Role Access"],
    href: "/our-work",
  },
];

const approachSteps = [
  {
    step: "01",
    title: "Discovery & Clarity",
    description:
      "We map business goals, user workflows, and technical constraints into a focused product blueprint.",
  },
  {
    step: "02",
    title: "Design Systems",
    description:
      "Typographic hierarchy, clean interfaces, and reusable component architectures built for longevity.",
  },
  {
    step: "03",
    title: "Engineering & AI",
    description:
      "Production-grade web apps, APIs, and retrieval-augmented AI systems engineered for reliability.",
  },
  {
    step: "04",
    title: "Launch & Growth",
    description:
      "Performance tuning, analytics, SEO, and iterative improvements after going live.",
  },
];

export default function ClientHome() {
  const [openContactUs, setOpenContactUs] = useState(false);
  const services = getServiceCards();

  return (
    <div className="bg-white text-neutral-950">
      {/* 1. Hero Section */}
      <section className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            {/* Editorial Headline */}
            <div className="lg:col-span-8 space-y-8">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-neutral-200 bg-[#f7f7f5]">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                  Digital Product &amp; AI Studio
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.05] text-neutral-950">
                From idea to digital reality, engineered with clarity.
              </h1>

              <p className="text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-2xl">
                Trikon Innovations designs minimalist web experiences, builds
                custom enterprise software, and deploys production RAG AI
                systems for ambitious teams.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpenContactUs(true)}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 text-white px-7 py-3.5 text-sm font-medium hover:bg-neutral-800 transition-colors"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <Link
                  href="/our-work"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white text-neutral-900 px-7 py-3.5 text-sm font-medium hover:border-neutral-950 transition-colors"
                >
                  Explore Selected Work
                </Link>
              </div>
            </div>

            {/* Right Architectural Index Card */}
            <div className="lg:col-span-4">
              <div className="border border-neutral-200 rounded-2xl bg-[#f7f7f5] overflow-hidden">
                <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                    Studio Index
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500">
                    KTM · EST 2020
                  </span>
                </div>

                <div className="grid grid-cols-2 divide-x divide-y divide-neutral-200 bg-white">
                  <div className="p-5">
                    <div className="text-3xl font-semibold tracking-tight text-neutral-950">
                      50+
                    </div>
                    <div className="text-xs text-neutral-500 mt-1">
                      Projects shipped
                    </div>
                  </div>
                  <div className="p-5 border-t-0">
                    <div className="text-3xl font-semibold tracking-tight text-neutral-950">
                      98%
                    </div>
                    <div className="text-xs text-neutral-500 mt-1">
                      Client satisfaction
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="text-3xl font-semibold tracking-tight text-neutral-950">
                      25+
                    </div>
                    <div className="text-xs text-neutral-500 mt-1">
                      Happy partners
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="text-3xl font-semibold tracking-tight text-neutral-950">
                      5+
                    </div>
                    <div className="text-xs text-neutral-500 mt-1">
                      Years building
                    </div>
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-neutral-200 flex items-center justify-between text-xs">
                  <span className="text-neutral-600">
                    RAG AI · ERP · Web Design
                  </span>
                  <Link
                    href="/aboutus"
                    className="font-mono text-neutral-950 hover:underline inline-flex items-center gap-1"
                  >
                    Studio
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Capabilities Section */}
      <section className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
                01 / Capabilities
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-neutral-950">
                Design, web, mobile, and custom software under one roof.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 hover:text-blue-600 transition-colors"
            >
              All services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200 rounded-2xl overflow-hidden">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group p-7 bg-white hover:bg-[#f7f7f5] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="font-mono text-xs text-neutral-400">
                        0{idx + 1}
                      </span>
                      <div className="h-10 w-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-700 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white transition-colors">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-neutral-950 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2 border-t border-neutral-200/80 pt-5 mb-8">
                      {service.features.slice(0, 4).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-xs text-neutral-600"
                        >
                          <Check className="h-3.5 w-3.5 text-neutral-400 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-950">
                    <span>Explore {service.title.toLowerCase()}</span>
                    <ArrowUpRight className="h-4 w-4 text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Selected Work Section */}
      <section className="border-b border-neutral-200 bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
                02 / Selected Work
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-neutral-950">
                Products built for real operational leverage.
              </h2>
            </div>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 hover:text-blue-600 transition-colors"
            >
              View full portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedWork.map((item) => (
              <Link
                key={item.index}
                href={item.href}
                className="group bg-white border border-neutral-200 rounded-2xl p-8 hover:border-neutral-400 transition-colors flex flex-col justify-between"
              >
                <div>
                  {/* Minimal Schematic Header */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#f7f7f5] border border-neutral-200 text-neutral-700">
                      {item.category}
                    </span>
                    <span className="font-mono text-xs text-neutral-400">
                      {item.index}
                    </span>
                  </div>

                  {/* Minimalist UI Blueprint Block */}
                  <div className="mb-7 rounded-xl border border-neutral-200 bg-[#fafaf8] p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-neutral-300" />
                        <span className="h-2 w-2 rounded-full bg-neutral-300" />
                        <span className="h-2 w-2 rounded-full bg-neutral-300" />
                      </div>
                      <span className="font-mono text-[10px] text-neutral-400 uppercase">
                        Production System
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-10 rounded-md bg-white border border-neutral-200/80 flex items-center px-3">
                        <div className="h-1.5 w-10 rounded-full bg-neutral-200" />
                      </div>
                      <div className="col-span-2 h-10 rounded-md bg-white border border-neutral-200/80 flex items-center justify-between px-3">
                        <div className="h-1.5 w-20 rounded-full bg-neutral-300" />
                        <div className="h-2 w-2 rounded-full bg-blue-600" />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-neutral-950 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                    {item.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-neutral-100">
                  <div className="flex flex-wrap gap-2">
                    {item.specs.map((spec) => (
                      <span
                        key={spec}
                        className="font-mono text-[11px] text-neutral-500"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-neutral-400 group-hover:text-neutral-950 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Studio Approach (Dark Contrast Band) */}
      <section className="bg-neutral-950 text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-3">
              03 / How We Work
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em]">
              A focused workflow from prototype to production.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-neutral-800 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-neutral-800">
            {approachSteps.map((item) => (
              <div key={item.step} className="p-8 space-y-4">
                <span className="font-mono text-xs text-blue-400">
                  {item.step}
                </span>
                <h3 className="text-lg font-medium text-white">{item.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Minimal CTA */}
      <section className="bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
                Let&apos;s Collaborate
              </p>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-neutral-950">
                Ready to turn your vision into a lasting digital product?
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => setOpenContactUs(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 text-white px-7 py-3.5 text-sm font-medium hover:bg-neutral-800 transition-colors"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/contactus"
                className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 px-7 py-3.5 text-sm font-medium hover:border-neutral-950 transition-colors"
              >
                Contact Studio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactusForm
        isOpen={openContactUs}
        onClose={() => setOpenContactUs(false)}
      />
    </div>
  );
}

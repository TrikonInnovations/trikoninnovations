import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Palette,
  Cpu,
  BarChart3,
  Check,
} from "lucide-react";
import { getServiceCards } from "./services-data";

const specializedCapabilities = [
  {
    index: "01",
    icon: Palette,
    title: "Brand Identity",
    description: "Logo systems, brand guidelines, and cohesive visual identity.",
  },
  {
    index: "02",
    icon: Cpu,
    title: "RAG & AI Systems",
    description: "Retrieval-augmented generation, semantic search, and LLM tools.",
  },
  {
    index: "03",
    icon: BarChart3,
    title: "Business Analytics",
    description: "Data pipelines, telemetry, and executive intelligence.",
  },
];

export default function ServicesPage() {
  const services = getServiceCards();

  return (
    <div className="bg-white text-neutral-950">
      {/* Header */}
      <section className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 md:pt-24 md:pb-20">
          <div className="max-w-3xl space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Capabilities &amp; Services
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-neutral-950">
              End-to-end digital capabilities from strategy to deployment.
            </h1>
            <p className="text-lg text-neutral-600 leading-relaxed">
              We combine minimalist product design, web and mobile engineering,
              and custom software architecture to help modern businesses launch
              and scale.
            </p>
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="border-b border-neutral-200 bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-200 border border-neutral-200 rounded-2xl overflow-hidden">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.slug}
                  className="p-8 md:p-10 bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-10">
                      <span className="font-mono text-xs text-neutral-400">
                        0{index + 1} / SERVICE
                      </span>
                      <div className="h-10 w-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-800">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 mb-3">
                      {service.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-8">
                      {service.description}
                    </p>

                    <div className="border-t border-neutral-100 pt-6 mb-10">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-400 mb-4">
                        What we deliver
                      </p>
                      <ul className="space-y-3">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-2.5 text-sm text-neutral-700"
                          >
                            <Check className="h-4 w-4 text-neutral-400 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-center justify-between w-full rounded-full border border-neutral-300 px-5 py-3 text-sm font-medium text-neutral-950 hover:bg-neutral-950 hover:text-white hover:border-neutral-950 transition-colors"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specialized Capabilities */}
      <section className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
              Additional Expertise
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-neutral-950">
              Specialized support where your product needs it most.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specializedCapabilities.map((cap) => {
              const CapIcon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="border border-neutral-200 rounded-2xl p-8 bg-white"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-neutral-400">
                      {cap.index}
                    </span>
                    <CapIcon className="h-5 w-5 text-neutral-800" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-950 mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-neutral-950 mb-3">
              Ready to scope your next build?
            </h2>
            <p className="text-neutral-600">
              Tell us about your timeline and objectives for a free technical
              consultation.
            </p>
          </div>
          <Link
            href="/contactus"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 text-white px-7 py-3.5 text-sm font-medium hover:bg-neutral-800 transition-colors flex-shrink-0"
          >
            Get a Free Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

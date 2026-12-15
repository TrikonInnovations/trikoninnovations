import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WorkCatalog from "./WorkCatalog";

export default function OurWorkPage() {
  return (
    <div className="bg-white text-neutral-950">
      {/* Editorial Hero */}
      <section className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 md:pt-24 md:pb-20">
          <div className="max-w-3xl space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Selected Work · Products We Build
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-neutral-950">
              Intelligent systems and enterprise platforms built for clarity.
            </h1>
            <p className="text-lg text-neutral-600 leading-relaxed">
              From citation-backed RAG AI assistants to full-scale enterprise
              ERP—every product is engineered for security, speed, and everyday
              usability.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-neutral-600">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-950 block mb-1">
                01 · AI &amp; Retrieval
              </span>
              RAG &amp; LLM-powered intelligence grounded in your private data.
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-950 block mb-1">
                02 · Security
              </span>
              Enterprise-grade access controls, audit trails, and compliance.
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-950 block mb-1">
                03 · Scale
              </span>
              Modular architectures designed to grow with your team.
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Catalog */}
      <WorkCatalog />

      {/* Bottom CTA */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
              Custom Solutions
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-neutral-950 mb-3">
              Need something tailored to your workflows?
            </h2>
            <p className="text-neutral-600">
              We build custom RAG solutions and enterprise applications around
              how your organization actually operates.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link
              href="/contactus"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 text-white px-7 py-3.5 text-sm font-medium hover:bg-neutral-800 transition-colors"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 text-neutral-900 px-7 py-3.5 text-sm font-medium hover:border-neutral-950 transition-colors"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

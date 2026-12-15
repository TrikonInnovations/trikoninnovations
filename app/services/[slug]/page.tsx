import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ArrowLeft } from "lucide-react";
import { getServiceBySlug, serviceSlugs } from "../services-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <div className="bg-white text-neutral-950">
      {/* Editorial Hero */}
      <section className="border-b border-neutral-200 bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 md:pt-16 md:pb-24">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-500 hover:text-neutral-950 mb-10 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-neutral-200 bg-white">
                <Icon className="h-4 w-4 text-neutral-900" />
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                  Capability Specification
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-neutral-950">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-2xl">
                {service.heroDescription}
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/contactus"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 text-white px-7 py-3.5 text-sm font-medium hover:bg-neutral-800 transition-colors"
              >
                Discuss this service
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Deliverables */}
      <section className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              01 / Overview
            </p>
            <p className="text-lg text-neutral-700 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-neutral-200 rounded-2xl p-8 bg-[#f7f7f5]">
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-5">
                Core Deliverables
              </p>
              <ul className="space-y-3.5">
                {service.deliverables.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm text-neutral-800"
                  >
                    <Check className="h-4 w-4 text-neutral-950 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
              02 / Principles
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-neutral-950">
              Why partner with Trikon
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-neutral-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-neutral-200">
            {service.whyChoose.map((item, index) => (
              <div key={index} className="p-8 bg-white space-y-3">
                <span className="font-mono text-xs text-neutral-400 block">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-semibold text-neutral-950">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-b border-neutral-200 bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
              03 / Process
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-neutral-950">
              How we execute
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-neutral-200 rounded-2xl p-7 space-y-3"
              >
                <span className="font-mono text-xs text-blue-600 block">
                  STEP 0{item.step}
                </span>
                <h3 className="text-lg font-semibold text-neutral-950">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="bg-neutral-950 text-white rounded-3xl p-10 md:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-3">
                Next Steps
              </p>
              <h2 className="text-2xl md:text-4xl font-semibold tracking-[-0.025em] mb-3">
                {service.ctaTitle}
              </h2>
              <p className="text-neutral-400">{service.ctaDescription}</p>
            </div>
            <Link
              href="/contactus"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-neutral-950 px-7 py-3.5 text-sm font-medium hover:bg-neutral-200 transition-colors flex-shrink-0"
            >
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

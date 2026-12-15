import React from "react";
import { Box, ArrowUpRight, Check } from "lucide-react";

const flovoTech = {
  id: "01",
  tag: "IN-HOUSE PRODUCT · 3D STUDIO",
  title: "Flovo Tech",
  description:
    "Integrated hardware storefront and on-demand 3D fabrication studio serving makers, creators, and engineers with instant .STL and .3MF print quoting and real-time order tracking.",
  features: [
    "Automated .STL & .3MF quoting",
    "Live print queue & order tracking",
    "Electronics & robotics store",
    "Community 3D model catalog",
    "Nationwide dispatch across Nepal",
  ],
  liveUrl: "https://flovotech.com/",
  liveLabel: "flovotech.com",
};

export default function WorkCatalog() {
  return (
    <div className="bg-[#f7f7f5] py-16 md:py-24 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Details */}
          <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between space-y-8">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#f7f7f5] border border-neutral-200 text-neutral-700">
                  {flovoTech.tag}
                </span>
                <span className="font-mono text-xs text-neutral-400">
                  {flovoTech.id}
                </span>
              </div>

              <div className="h-11 w-11 rounded-xl border border-neutral-200 bg-[#fafaf8] flex items-center justify-center text-neutral-900 mb-6">
                <Box className="h-5 w-5" />
              </div>

              <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 mb-4">
                {flovoTech.title}
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed max-w-xl">
                {flovoTech.description}
              </p>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-neutral-100">
                {flovoTech.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2.5 text-sm text-neutral-700"
                  >
                    <Check className="h-4 w-4 text-neutral-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={flovoTech.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-950 text-white px-6 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors"
                >
                  Visit {flovoTech.liveLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://flovotech.com/print/track"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 hover:border-neutral-950 transition-colors"
                >
                  Track Print Order
                  <ArrowUpRight className="h-4 w-4 text-neutral-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Minimalist Preview Frame */}
          <div className="lg:col-span-5 bg-[#fafaf8] border-t lg:border-t-0 lg:border-l border-neutral-200 p-8 md:p-10 flex flex-col justify-center">
            <div className="rounded-xl border border-neutral-200 bg-white overflow-hidden">
              <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between bg-[#f7f7f5]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                </div>
                <span className="font-mono text-[11px] text-neutral-500">
                  https://flovotech.com
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div className="border border-neutral-200 rounded-lg p-4 bg-[#fafaf8]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      3D Print Studio
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                  <div className="text-sm font-medium text-neutral-950">
                    Instant .STL &amp; .3MF Quoting
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">
                    Automated slicing, volume calculation &amp; turnaround
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-neutral-200 rounded-lg p-3.5">
                    <div className="font-mono text-[10px] uppercase text-neutral-400">
                      Storefront
                    </div>
                    <div className="text-xs font-medium text-neutral-900 mt-1">
                      Electronics &amp; Robotics
                    </div>
                  </div>
                  <div className="border border-neutral-200 rounded-lg p-3.5">
                    <div className="font-mono text-[10px] uppercase text-neutral-400">
                      Order Tracking
                    </div>
                    <div className="text-xs font-medium text-neutral-900 mt-1">
                      Live Queue &amp; Dispatch
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

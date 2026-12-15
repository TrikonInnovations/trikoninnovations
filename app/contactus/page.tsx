import React from "react";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import ContactFormClient from "./ContactFormClient";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "info@trikoninnovations.com",
    sub: "Send us an email anytime",
    href: "mailto:info@trikoninnovations.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+977-9704528366",
    sub: "Mon–Fri from 9am to 6pm",
    href: "tel:+9779704528366",
  },
  {
    icon: MapPin,
    label: "Studio",
    value: "Gokarneshowr, Kathmandu",
    sub: "Attarkhel, Jorpati, Kathmandu",
    href: undefined,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Monday – Friday",
    sub: "9:00 AM – 6:00 PM",
    href: undefined,
  },
];

export default function ContactUsPage() {
  return (
    <div className="bg-white text-neutral-950">
      {/* Header */}
      <section className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 md:pt-24 md:pb-20">
          <div className="max-w-3xl space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              Contact Studio
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-neutral-950">
              Let&apos;s build your next digital product together.
            </h1>
            <p className="text-lg text-neutral-600 leading-relaxed">
              Ready to start a project or explore how RAG AI and custom software
              can help your team? Reach out directly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Section */}
      <section className="bg-[#f7f7f5] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Directory */}
            <div className="lg:col-span-5 border border-neutral-200 rounded-2xl bg-white divide-y divide-neutral-200 overflow-hidden">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="p-6 sm:p-7 flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full border border-neutral-200 bg-[#f7f7f5] flex items-center justify-center text-neutral-900 flex-shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-400 mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="inline-flex items-center gap-1 text-base font-medium text-neutral-950 hover:text-blue-600 transition-colors break-all"
                        >
                          {item.value}
                          <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 flex-shrink-0" />
                        </a>
                      ) : (
                        <p className="text-base font-medium text-neutral-950">
                          {item.value}
                        </p>
                      )}
                      <p className="text-xs text-neutral-500 mt-1">{item.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

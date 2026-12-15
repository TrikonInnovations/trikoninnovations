import React from "react";
import Link from "next/link";
import {
  Users,
  Target,
  Lightbulb,
  Award,
  TrendingUp,
  Globe,
  Code,
  Palette,
  ArrowRight,
  Check,
} from "lucide-react";

const values = [
  {
    index: "01",
    icon: Target,
    title: "Innovation First",
    description:
      "We push technical and visual boundaries to deliver clean, modern solutions that stand the test of time.",
  },
  {
    index: "02",
    icon: Users,
    title: "Client Partnership",
    description:
      "We work closely alongside your stakeholders, treating every engagement as a shared product journey.",
  },
  {
    index: "03",
    icon: Award,
    title: "Engineering Rigor",
    description:
      "Quality is non-negotiable. We ship maintainable architectures, accessible interfaces, and reliable systems.",
  },
  {
    index: "04",
    icon: Lightbulb,
    title: "Creative Clarity",
    description:
      "We strip away complexity to solve hard business problems with simple, intuitive products.",
  },
];

const stats = [
  { number: "50+", label: "Projects Completed" },
  { number: "25+", label: "Happy Clients" },
  { number: "5+", label: "Years Experience" },
  { number: "100%", label: "Client Satisfaction" },
];

const pillars = [
  { icon: Code, title: "Development", sub: "Full-stack & AI systems" },
  { icon: Palette, title: "Design", sub: "Minimalist UI/UX & systems" },
  { icon: Globe, title: "Digital", sub: "Scalable cloud platforms" },
  { icon: TrendingUp, title: "Growth", sub: "SEO & measurable reach" },
];

const expertise = [
  "Web App Development",
  "UI/UX Design",
  "Mobile App Development",
  "Custom Software & ERP",
  "RAG & AI Systems",
  "E-commerce Platforms",
  "API Integration",
  "Cloud & Performance",
];

export default function AboutUsPage() {
  return (
    <div className="bg-white text-neutral-950">
      {/* Hero */}
      <section className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                About Trikon Innovations
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-neutral-950">
                Your vision, our expertise—creating lasting digital impact.
              </h1>
              <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
                Whether you have a new product concept, a technical challenge,
                or an enterprise workflow to modernize, the Trikon Innovations
                team turns ambition into dependable software.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/contactus"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 text-white px-7 py-3.5 text-sm font-medium hover:bg-neutral-800 transition-colors"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#values"
                  className="inline-flex items-center justify-center rounded-full border border-neutral-300 text-neutral-900 px-7 py-3.5 text-sm font-medium hover:border-neutral-950 transition-colors"
                >
                  Our Values
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 border border-neutral-200 rounded-2xl overflow-hidden divide-x divide-y divide-neutral-200 bg-[#f7f7f5]">
                {pillars.map((pillar, i) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className={`p-6 bg-white ${i < 2 ? "border-t-0" : ""}`}
                    >
                      <Icon className="h-5 w-5 text-neutral-900 mb-6" />
                      <h3 className="text-base font-semibold text-neutral-950">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-neutral-500 mt-1">
                        {pillar.sub}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-neutral-200 bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-neutral-200">
            {stats.map((stat) => (
              <div key={stat.label} className="py-10 px-6 first:pl-0">
                <div className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950">
                  {stat.number}
                </div>
                <div className="font-mono text-xs uppercase tracking-wider text-neutral-500 mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="values" className="border-b border-neutral-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
              01 / Core Values
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-neutral-950 mb-4">
              Principles that guide every release.
            </h2>
            <p className="text-neutral-600">
              From rapid prototypes to full-scale digital transformations, our
              standards remain consistent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-neutral-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-neutral-200">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.index} className="p-8 bg-white space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-neutral-400">
                      {value.index}
                    </span>
                    <Icon className="h-5 w-5 text-neutral-800" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-950 pt-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise Dark Band */}
      <section className="bg-neutral-950 text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                02 / Expertise
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em]">
                Multidisciplinary teams built for measurable outcomes.
              </h2>
              <p className="text-neutral-400 leading-relaxed max-w-xl">
                Our designers, engineers, and strategists collaborate tightly to
                ship cohesive software without handoff friction.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {expertise.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 text-sm text-neutral-200"
                  >
                    <Check className="h-4 w-4 text-blue-400 flex-shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-neutral-800 rounded-2xl p-8 md:p-10 bg-neutral-900/60 space-y-6">
                <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                  Start a Conversation
                </p>
                <h3 className="text-2xl font-semibold">
                  Ready to transform your roadmap?
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Let&apos;s discuss your goals and outline a practical path to
                  launch.
                </p>
                <Link
                  href="/contactus"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-neutral-950 px-6 py-3 text-sm font-medium hover:bg-neutral-200 transition-colors"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#f7f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-neutral-950 mb-3">
              Let&apos;s build something enduring together.
            </h2>
            <p className="text-neutral-600">
              Discuss a proof of concept, custom software platform, or design
              overhaul with our studio team.
            </p>
          </div>
          <Link
            href="/contactus"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 text-white px-7 py-3.5 text-sm font-medium hover:bg-neutral-800 transition-colors flex-shrink-0"
          >
            Get In Touch
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

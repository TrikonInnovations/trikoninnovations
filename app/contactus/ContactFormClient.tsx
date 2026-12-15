"use client";

import React, { useState } from "react";
import { ArrowUpRight, Mail, MapPin, MessageSquare, User } from "lucide-react";

const inquiryTopics = [
  "Website Design",
  "Web App Development",
  "Software Development",
  "Mobile App Development",
  "RAG & AI Systems",
];

export default function ContactFormClient() {
  const [selectedTopic, setSelectedTopic] = useState<string>("Website Design");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    description: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const emailBody = `
New Contact Form Submission

Topic: ${selectedTopic}
Full Name: ${formData.fullName}
Email: ${formData.email}
Address: ${formData.address}
Description: ${formData.description}

Submitted on: ${new Date().toLocaleString()}
      `;

      const mailtoLink = `mailto:info@trikoninnovations.com?subject=${encodeURIComponent(
        `[${selectedTopic}] New Inquiry - ${formData.fullName}`
      )}&body=${encodeURIComponent(emailBody)}`;

      window.open(mailtoLink, "_blank");
      setStatus("success");
      setFormData({ fullName: "", email: "", address: "", description: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-2xl p-8 md:p-10">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
          Project Inquiry
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          Send us a message
        </h2>
        <p className="text-sm text-neutral-600 mt-1">
          Fill out the brief below and we&apos;ll respond within 24 hours.
        </p>
      </div>

      {/* Topic Chips */}
      <div className="mb-6">
        <span className="block font-mono text-xs uppercase tracking-wider text-neutral-500 mb-2.5">
          Area of Interest
        </span>
        <div className="flex flex-wrap gap-2">
          {inquiryTopics.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  active
                    ? "bg-neutral-950 text-white"
                    : "bg-[#f7f7f5] text-neutral-700 border border-neutral-200 hover:border-neutral-400"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-fullName"
              className="block font-mono text-xs uppercase tracking-wider text-neutral-600 mb-1.5"
            >
              Full Name *
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 h-4 w-4" />
              <input
                type="text"
                id="contact-fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-neutral-200 rounded-lg bg-white text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors"
                placeholder="Jane Doe"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-xs uppercase tracking-wider text-neutral-600 mb-1.5"
            >
              Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 h-4 w-4" />
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-neutral-200 rounded-lg bg-white text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors"
                placeholder="jane@company.com"
              />
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-address"
            className="block font-mono text-xs uppercase tracking-wider text-neutral-600 mb-1.5"
          >
            Address / Organization *
          </label>
          <div className="relative">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 h-4 w-4" />
            <input
              type="text"
              id="contact-address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-neutral-200 rounded-lg bg-white text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors"
              placeholder="Kathmandu, Nepal"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-description"
            className="block font-mono text-xs uppercase tracking-wider text-neutral-600 mb-1.5"
          >
            Project Description *
          </label>
          <div className="relative">
            <MessageSquare className="absolute left-3.5 top-3 text-neutral-400 h-4 w-4" />
            <textarea
              id="contact-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={5}
              className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-neutral-200 rounded-lg bg-white text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors resize-none"
              placeholder="Tell us about your project, timeline, and goals..."
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-neutral-950 text-white py-3.5 px-6 text-sm font-medium hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
        >
          Send Message
          <ArrowUpRight className="h-4 w-4" />
        </button>

        {status === "success" && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 text-center">
            Your email draft has been opened. You can also write directly to{" "}
            <a href="mailto:info@trikoninnovations.com" className="underline font-medium">
              info@trikoninnovations.com
            </a>
            .
          </div>
        )}

        {status === "error" && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 text-center">
            Could not open your mail client. Please email info@trikoninnovations.com directly.
          </div>
        )}
      </form>
    </div>
  );
}

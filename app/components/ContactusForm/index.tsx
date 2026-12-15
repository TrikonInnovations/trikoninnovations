"use client";

import React, { useEffect, useState } from "react";
import { Mail, MapPin, User, MessageSquare, X, ArrowUpRight } from "lucide-react";

interface ContactusFormProps {
  isOpen: boolean;
  onClose: () => void;
}

function ContactusForm({ isOpen, onClose }: ContactusFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const emailBody = `
New Contact Form Submission

Full Name: ${formData.fullName}
Email: ${formData.email}
Address: ${formData.address}
Description: ${formData.description}

Submitted on: ${new Date().toLocaleString()}
      `;

      const mailtoLink = `mailto:info@trikoninnovations.com?subject=${encodeURIComponent(
        `New Project Inquiry - ${formData.fullName}`
      )}&body=${encodeURIComponent(emailBody)}`;

      window.open(mailtoLink, "_blank");

      setSubmitStatus("success");
      setFormData({
        fullName: "",
        email: "",
        address: "",
        description: "",
      });

      setTimeout(() => {
        setSubmitStatus("idle");
        onClose();
      }, 2000);
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitStatus("idle");
    setFormData({
      fullName: "",
      email: "",
      address: "",
      description: "",
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 overflow-y-auto bg-neutral-950/45 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="bg-white border border-neutral-200 rounded-2xl max-w-xl w-full my-8 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-5 border-b border-neutral-200 bg-[#f7f7f5]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 mb-1">
              Start a Project
            </p>
            <h2 id="contact-modal-title" className="text-xl font-semibold tracking-tight text-neutral-950">
              Tell us about your project
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 text-neutral-500 hover:text-neutral-950 hover:bg-neutral-200/60 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="modal-fullName"
                  className="block font-mono text-xs uppercase tracking-wider text-neutral-600 mb-1.5"
                >
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 h-4 w-4" />
                  <input
                    type="text"
                    id="modal-fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-neutral-200 rounded-lg bg-white text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors"
                    placeholder="Jane Doe"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-email"
                  className="block font-mono text-xs uppercase tracking-wider text-neutral-600 mb-1.5"
                >
                  Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 h-4 w-4" />
                  <input
                    type="email"
                    id="modal-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-neutral-200 rounded-lg bg-white text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-address"
                className="block font-mono text-xs uppercase tracking-wider text-neutral-600 mb-1.5"
              >
                Location / Company *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 h-4 w-4" />
                <input
                  type="text"
                  id="modal-address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-neutral-200 rounded-lg bg-white text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors"
                  placeholder="Kathmandu, Nepal"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-description"
                className="block font-mono text-xs uppercase tracking-wider text-neutral-600 mb-1.5"
              >
                Project Brief *
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3.5 top-3 text-neutral-400 h-4 w-4" />
                <textarea
                  id="modal-description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-neutral-200 rounded-lg bg-white text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors resize-none"
                  placeholder="Share your goals, scope, and timeline..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-neutral-950 text-white py-3 px-5 rounded-full text-sm font-medium hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? "Preparing message..." : "Send Inquiry"}
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {submitStatus === "success" && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <p className="text-emerald-800 text-xs font-medium text-center">
                  Your inquiry draft has been opened in your mail client.
                </p>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800 text-xs font-medium text-center">
                  Something went wrong. Please email us directly below.
                </p>
              </div>
            )}
          </form>

          <div className="mt-5 pt-4 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
            <span>Prefer direct email?</span>
            <a
              href="mailto:info@trikoninnovations.com"
              className="font-mono text-neutral-900 hover:underline inline-flex items-center gap-1"
            >
              info@trikoninnovations.com
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactusForm;

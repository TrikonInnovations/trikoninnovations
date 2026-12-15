"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Brain,
  Building2,
  FileSearch,
  MessageSquare,
  LayoutDashboard,
  Package,
  Box,
  Truck,
  ArrowUpRight,
  Check,
} from "lucide-react";

type CategoryFilter = "all" | "rag" | "enterprise" | "commerce";

interface WorkItem {
  id: string;
  category: "rag" | "enterprise" | "commerce";
  tag: string;
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  liveUrl?: string;
  liveLabel?: string;
}

const workItems: WorkItem[] = [
  {
    id: "01",
    category: "rag",
    tag: "RAG · AI",
    title: "RAG-Powered Knowledge Assistant",
    description:
      "Enterprise search and Q&A that uses your documents and data. Ask questions in natural language and get accurate answers grounded in your own knowledge base.",
    features: [
      "Document retrieval",
      "Semantic search",
      "Citation-backed answers",
      "Multi-source RAG",
    ],
    icon: <FileSearch className="h-5 w-5" />,
  },
  {
    id: "02",
    category: "rag",
    tag: "RAG · LLM",
    title: "Smart Document Chat",
    description:
      "Chat with PDFs, contracts, and internal docs using retrieval-augmented generation. Reduces search time and helps teams find information instantly.",
    features: [
      "PDF & doc ingestion",
      "Conversational AI",
      "Context-aware responses",
      "Audit trail",
    ],
    icon: <MessageSquare className="h-5 w-5" />,
  },
  {
    id: "03",
    category: "rag",
    tag: "RAG · ENTERPRISE",
    title: "Internal Knowledge Hub",
    description:
      "Centralized AI assistant that indexes wikis, tickets, and runbooks. Delivers precise answers with source links for compliance and trust.",
    features: [
      "Unified knowledge base",
      "Real-time indexing",
      "Role-based access",
      "Slack/Teams integration",
    ],
    icon: <Brain className="h-5 w-5" />,
  },
  {
    id: "04",
    category: "enterprise",
    tag: "ERP",
    title: "Enterprise ERP Suite",
    description:
      "End-to-end ERP for finance, inventory, procurement, HR, and manufacturing. Streamline operations, reporting, and compliance in one platform.",
    features: [
      "Finance & accounting",
      "Inventory & supply chain",
      "HR & payroll",
      "Manufacturing & production",
    ],
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    id: "05",
    category: "enterprise",
    tag: "ENTERPRISE · BI",
    title: "Unified Business Dashboard",
    description:
      "Single dashboard for KPIs, sales, inventory, and team performance. Real-time analytics and customizable reports for decision-making.",
    features: [
      "Real-time analytics",
      "Custom reports",
      "Role-based views",
      "Export & scheduling",
    ],
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    id: "06",
    category: "enterprise",
    tag: "ERP · SCM",
    title: "Procurement & Inventory System",
    description:
      "Purchase orders, vendor management, stock tracking, and reorder automation. Integrated with ERP and accounting for full traceability.",
    features: [
      "PO & approvals",
      "Vendor portal",
      "Stock alerts",
      "Barcode & batch tracking",
    ],
    icon: <Package className="h-5 w-5" />,
  },
  {
    id: "07",
    category: "commerce",
    tag: "COMMERCE · 3D STUDIO",
    title: "Flovo Tech",
    description:
      "Integrated hardware storefront and on-demand 3D fabrication studio serving makers, creators, and engineers with instant .STL and .3MF print quoting.",
    features: [
      "Automated .STL & .3MF quoting",
      "Electronics & robotics store",
      "Community 3D model catalog",
      "Nationwide dispatch across Nepal",
    ],
    icon: <Box className="h-5 w-5" />,
    liveUrl: "https://flovotech.com/",
    liveLabel: "flovotech.com",
  },
  {
    id: "08",
    category: "commerce",
    tag: "WEB · SUPPLY CHAIN",
    title: "Bholan Suppliers",
    description:
      "Bilingual web platform for housing and construction materials—supplying sand, gravel, stones, and bricks with scheduled site delivery around Suntakhan, Gokarneshwor.",
    features: [
      "Bilingual Nepali & English UI",
      "Construction material catalog",
      "Transport & fleet dispatch",
      "Direct call & inquiry workflow",
    ],
    icon: <Truck className="h-5 w-5" />,
    liveUrl: "https://bholansuppliers.com.np/",
    liveLabel: "bholansuppliers.com.np",
  },
];

const filters: { key: CategoryFilter; label: string }[] = [
  { key: "all", label: "All Products (08)" },
  { key: "rag", label: "RAG & AI (03)" },
  { key: "enterprise", label: "Enterprise & ERP (03)" },
  { key: "commerce", label: "Web & Commerce (02)" },
];

export default function WorkCatalog() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");

  const filtered =
    activeFilter === "all"
      ? workItems
      : workItems.filter((item) => item.category === activeFilter);

  return (
    <div>
      {/* Filter Bar */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const active = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-neutral-950 text-white"
                      : "bg-[#f7f7f5] text-neutral-600 hover:text-neutral-950 border border-neutral-200"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-neutral-500">
            Showing {filtered.length} systems
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <div className="bg-[#f7f7f5] py-16 md:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-neutral-200 rounded-2xl p-8 flex flex-col justify-between hover:border-neutral-400 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#f7f7f5] border border-neutral-200 text-neutral-700">
                      {product.tag}
                    </span>
                    <span className="font-mono text-xs text-neutral-400">
                      {product.id}
                    </span>
                  </div>

                  <div className="h-11 w-11 rounded-xl border border-neutral-200 bg-[#fafaf8] flex items-center justify-center text-neutral-900 mb-6">
                    {product.icon}
                  </div>

                  <h2 className="text-xl font-semibold tracking-tight text-neutral-950 mb-3">
                    {product.title}
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                    {product.description}
                  </p>
                </div>

                <div>
                  <ul className="space-y-2.5 border-t border-neutral-100 pt-5 mb-6">
                    {product.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-xs text-neutral-700"
                      >
                        <Check className="h-3.5 w-3.5 text-neutral-400 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {product.liveUrl ? (
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-950 hover:text-blue-600 transition-colors"
                    >
                      Visit {product.liveLabel ?? "Live Site"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href="/contactus"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-950 hover:text-blue-600 transition-colors"
                    >
                      Request Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

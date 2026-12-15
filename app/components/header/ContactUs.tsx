"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

function ContactUs({ fullWidth = false, onClick }: { fullWidth?: boolean; onClick?: () => void }) {
  return (
    <Link
      href="/contactus"
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-1.5 rounded-full bg-neutral-950 text-white text-sm font-medium px-5 h-10 hover:bg-neutral-800 transition-colors ${
        fullWidth ? "w-full" : ""
      }`}
    >
      <span>Start a Project</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
    </Link>
  );
}

export default ContactUs;

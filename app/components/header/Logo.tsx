"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center focus:outline-none group"
      aria-label="Trikon Innovations Home"
    >
      <Image
        src="/trikon.png"
        alt="Trikon Innovations"
        width={124}
        height={40}
        className={`h-8 w-auto object-contain transition-opacity group-hover:opacity-75 ${
          inverted ? "brightness-0 invert" : ""
        }`}
        priority
      />
    </Link>
  );
}

export default Logo;

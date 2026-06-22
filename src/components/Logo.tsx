"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * BloomRise mark — inline geometric "bloom + upward arrow" fallback, inspired by
 * the official logo. Used only if the raster icon fails to load.
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brg" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#06B6D4" />
          <stop offset="0.5" stopColor="#2563EB" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <path d="M16 18 L12 40 L25 33 Z" fill="url(#brg)" opacity="0.55" />
      <path d="M48 18 L52 40 L39 33 Z" fill="url(#brg)" opacity="0.7" />
      <path d="M24 14 L21 36 L33 30 Z" fill="url(#brg)" opacity="0.6" />
      <path d="M40 14 L43 36 L31 30 Z" fill="url(#brg)" opacity="0.8" />
      <path d="M19 42 L30 54 L31 39 Z" fill="url(#brg)" opacity="0.5" />
      <path d="M45 42 L34 54 L33 39 Z" fill="url(#brg)" opacity="0.65" />
      <path d="M32 9 L43 28 L36 28 L36 52 L28 52 L28 28 L21 28 Z" fill="url(#brg)" />
    </svg>
  );
}

/**
 * Official BloomRise icon (raster, transparent), cropped from the brand lockup.
 * Falls back to the inline SVG mark if the image fails to load.
 */
export function LogoIcon({ className = "h-8 w-8" }: { className?: string }) {
  const [ok, setOk] = useState(true);
  if (!ok) return <LogoMark className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-icon.png"
      alt="BloomRise"
      className={`${className} object-contain`}
      onError={() => setOk(false)}
    />
  );
}

/** Logo lockup (icon + wordmark) for the navbar and footer. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="BloomRise home"
    >
      <LogoIcon className="h-8 w-8 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="text-lg font-bold tracking-tight text-ink-primary">
        Bloom<span className="text-brand-blue">Rise</span>
      </span>
    </Link>
  );
}

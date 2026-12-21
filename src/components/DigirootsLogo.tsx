"use client";

import React from "react";

interface DigirootsLogoProps {
  variant?: "dark" | "light";
  size?: "nav" | "footer";
  className?: string;
}

/**
 * Brand wordmark matching the uploaded Digiroots identity:
 * lowercase bold geometric-humanist "digiroots" + vibrant lime-green circular dot.
 */
export function DigirootsLogo({
  variant = "dark",
  size = "nav",
  className = "",
}: DigirootsLogoProps) {
  const textColor = variant === "light" ? "#ffffff" : "#000000";
  const dotColor = "#7ae559";

  const isFooter = size === "footer";

  return (
    <span
      className={`inline-flex items-baseline select-none leading-none ${className}`}
      style={{
        fontFamily: "var(--font-logo), 'Plus Jakarta Sans', sans-serif",
        fontWeight: 700,
        letterSpacing: "-0.04em",
        textTransform: "none",
        color: textColor,
        fontSize: isFooter ? "clamp(56px, 10vw, 132px)" : "28px",
        lineHeight: 0.92,
      }}
      aria-label="digiroots."
    >
      <span>digiroots</span>
      <span
        aria-hidden="true"
        style={{
          display: "inline-block",
          width: isFooter ? "0.18em" : "7px",
          height: isFooter ? "0.18em" : "7px",
          borderRadius: "9999px",
          backgroundColor: dotColor,
          marginLeft: isFooter ? "0.04em" : "2px",
          transform: isFooter ? "translateY(-0.02em)" : "translateY(-1px)",
          flexShrink: 0,
        }}
      />
    </span>
  );
}

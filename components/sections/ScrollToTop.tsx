"use client";

import React, { useEffect, useState } from "react";

const ScrollToTopButton = () => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setVisible(scrollTop > 220);

      if (docHeight <= 0) {
        setProgress(0);
        return;
      }

      const percentage = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setProgress(percentage);
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Scroll back to top"
      title={`Scrolled ${Math.round(progress)}% — Back to top`}
      className={`fixed right-6 bottom-6 z-50 flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-white text-[#0B0D10] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:text-[#7557DE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7557DE] ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Circular Progress Ring */}
      <svg
        className="h-13 w-13 -rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        {/* Track */}
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#102C54"
          strokeOpacity="0.16"
          strokeWidth="2.5"
        />
        {/* Active Fill */}
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#7557DE"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-[stroke-dashoffset] duration-100 ease-out"
        />
      </svg>

      {/* Up Arrow Icon */}
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="absolute h-4 w-4"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10 15V5m0 0l-4 4m4-4l4 4"
        />
      </svg>
    </button>
  );
};

export default ScrollToTopButton;
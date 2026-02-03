"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

interface PrimeTagProps {
  variant?: "default" | "small" | "badge";
  className?: string;
}

export function PrimeTag({
  variant = "default",
  className = "",
}: PrimeTagProps) {
  if (variant === "badge") {
    return (
      <motion.div
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FF9900]/20 ${className}`}
        whileHover={{ scale: 1.05 }}
      >
        <Zap className="w-3 h-3 text-[#FF9900] fill-[#FF9900]" />
        <span className="text-xs font-bold text-[#FF9900]">Prime</span>
      </motion.div>
    );
  }

  if (variant === "small") {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <span className="text-[#00A8E1] font-bold text-xs">prime</span>
      </div>
    );
  }

  return (
    <motion.div
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gradient-to-r from-[#232F3E] to-[#37475A] ${className}`}
      whileHover={{ scale: 1.02 }}
    >
      <svg viewBox="0 0 60 20" className="w-12 h-4" fill="none">
        <path
          d="M5.2 14.8c5.5 4 13.5 6.2 20.4 6.2 10 0 18.5-3.7 25-9.8.5-.5 0-1.1-.6-.8-7.4 4.3-16.6 6.9-26.1 6.9-6.3 0-13.2-1.3-19.6-4-.9-.4-1.7.6-.9 1.5z"
          fill="#FF9900"
        />
        <text
          x="8"
          y="12"
          fill="#FF9900"
          fontSize="11"
          fontWeight="bold"
          fontStyle="italic"
        >
          prime
        </text>
      </svg>
    </motion.div>
  );
}

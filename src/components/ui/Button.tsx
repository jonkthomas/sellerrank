"use client";

import { forwardRef, type ReactNode } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      className = "",
      type = "button",
      disabled = false,
      onClick,
    },
    ref,
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "bg-gradient-to-b from-[#FFD814] to-[#FF9900] text-[#0F1111] hover:shadow-[0_10px_40px_rgba(255,153,0,0.4)] hover:-translate-y-0.5 border border-[#FFA500]",
      secondary:
        "bg-gradient-to-r from-[#0F6B3A] to-[#10B981] text-white hover:shadow-[0_10px_40px_rgba(15,107,58,0.4)] hover:-translate-y-0.5",
      ghost: "bg-transparent text-[#F5F0E6] hover:bg-[#FF9900]/10",
      outline:
        "bg-transparent border-2 border-[#FF9900] text-[#FF9900] hover:bg-[#FF9900] hover:text-[#0F1111]",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm gap-1.5",
      md: "px-6 py-3 text-base gap-2",
      lg: "px-8 py-4 text-lg gap-2.5",
    };

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={disabled}
        onClick={onClick}
        whileHover={disabled ? undefined : { scale: 1.02 }}
        whileTap={disabled ? undefined : { scale: 0.98 }}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      >
        {/* Shine effect */}
        <span className="absolute inset-0 w-full h-full">
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        </span>
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>
      </motion.button>
    );
  },
);

Button.displayName = "Button";

export { Button };

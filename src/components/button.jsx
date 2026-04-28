import React from "react";

export default function Button({
  children,
  variant = "default",
  size = "default",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    default: "bg-black text-white hover:bg-gray-800",
    outline: "border border-black text-black hover:bg-black hover:text-white",
    secondary: "bg-gray-100 text-black hover:bg-gray-200",
    ghost: "hover:bg-gray-100",
    
    // 🔥 Premium Buttons (your main usage)
    pill: "rounded-full bg-black text-white border border-black font-semibold hover:bg-white hover:text-black",
    "pill-light":
      "rounded-full bg-white text-black border border-white font-semibold hover:bg-transparent hover:text-white",
    "pill-outline":
      "rounded-full bg-transparent text-black border border-black font-semibold hover:bg-black hover:text-white",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 px-3",
    lg: "h-11 px-8",
    pill: "h-12 px-7 text-sm",
    "pill-lg": "h-14 px-10 text-base",
  };

  return (
    <button
      className={`${base} ${variants[variant] || ""} ${
        sizes[size] || ""
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
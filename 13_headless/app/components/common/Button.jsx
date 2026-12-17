import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

  const variants = {
    primary:
      "bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#F5D77A] shadow-sm shadow-[#D4AF37]/10",
    secondary:
      "bg-[#222228] text-[#F5F5F0] border border-[#29292E] hover:border-[#D4AF37]/60 hover:text-[#F5D77A]",
    outline:
      "bg-transparent text-[#D4AF37] border border-[#D4AF37]/60 hover:bg-[#D4AF37] hover:text-[#0B0B0D]",
    ghost:
      "bg-transparent text-[#F5F5F0] hover:bg-[#141417] hover:text-[#D4AF37]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs uppercase tracking-[0.12em]",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-sm sm:text-base",
  };

  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${
    sizes[size] || sizes.md
  } ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

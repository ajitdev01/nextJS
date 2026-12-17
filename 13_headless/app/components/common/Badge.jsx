export default function Badge({
  children,
  variant = "gold",
  className = "",
}) {
  const variants = {
    gold: "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]",
    outline: "border-[#29292E] bg-transparent text-[#A1A1AA]",
    subtle: "border-[#29292E] bg-[#141417] text-[#F5F5F0]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] ${
        variants[variant] || variants.gold
      } ${className}`.trim()}
    >
      {children}
    </span>
  );
}

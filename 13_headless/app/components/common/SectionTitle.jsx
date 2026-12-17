import Badge from "./Badge";

export default function SectionTitle({
  badge,
  title,
  description,
  align = "left",
  className = "",
}) {
  const isCentered = align === "center";

  return (
    <div
      className={`${
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"
      } ${className}`.trim()}
    >
      {badge && (
        <div className="mb-4">
          <Badge>{badge}</Badge>
        </div>
      )}
      <h2 className="font-serif text-3xl font-semibold leading-[1.16] tracking-tight text-[#F5F5F0] sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-4 flex items-center gap-2 ${isCentered ? "justify-center" : ""}`}
      >
        <span className="h-px w-12 bg-gradient-to-r from-[#D4AF37] to-[#F5D77A]/30" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
        {isCentered && (
          <span className="h-px w-12 bg-gradient-to-l from-[#D4AF37] to-[#F5D77A]/30" />
        )}
      </div>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#B4B4BE] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

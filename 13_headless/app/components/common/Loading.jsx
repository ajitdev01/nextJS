export default function Loading({ label = "Loading curated content..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-4 py-16 text-center"
    >
      <div className="relative h-10 w-10">
        <span className="absolute inset-0 rounded-full border-2 border-[#29292E]" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#D4AF37]" />
      </div>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A1A1AA]">
        {label}
      </p>
    </div>
  );
}

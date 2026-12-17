"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Badge from "../common/Badge";

export default function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrevious,
  onNext,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onPrevious();
      } else if (event.key === "ArrowRight") {
        onNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onPrevious, onNext]);

  if (!isOpen || !activeItem) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${activeItem.title}`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/90 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Lightbox Frame */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#29292E] bg-[#141417] shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#29292E] px-5 py-4">
          <div className="flex items-center gap-3">
            <Badge variant="gold">{activeItem.category}</Badge>
            <span className="text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
              {activeIndex + 1} / {items.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#29292E] bg-[#0B0B0D] text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/60 hover:text-[#F5F5F0] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative aspect-[16/10] w-full bg-[#0B0B0D]">
          <Image
            src={activeItem.image}
            alt={activeItem.title}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={onPrevious}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#29292E] bg-[#0B0B0D]/85 text-[#F5F5F0] backdrop-blur-sm transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#29292E] bg-[#0B0B0D]/85 text-[#F5F5F0] backdrop-blur-sm transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption Footer */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#29292E] px-6 py-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#F5F5F0] sm:text-2xl">
              {activeItem.title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
              {activeItem.caption}
            </p>
          </div>
          <p className="shrink-0 text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
            {activeItem.location} &middot; {activeItem.year}
          </p>
        </div>
      </div>
    </div>
  );
}

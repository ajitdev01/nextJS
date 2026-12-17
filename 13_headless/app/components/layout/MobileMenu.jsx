"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig } from "@/app/data/siteData";
import Button from "../common/Button";

export default function MobileMenu({ isOpen, onClose, pathname }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      id="mobile-navigation-drawer"
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-[#29292E] bg-[#0B0B0D] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#29292E] pb-5">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5 text-[#F5F5F0]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded border border-[#D4AF37]/60 bg-[#141417] font-serif text-xs font-semibold text-[#D4AF37]">
              DO
            </span>
            <span className="font-serif text-lg font-semibold tracking-[0.16em]">
              {siteConfig.name}
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#29292E] bg-[#141417] text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/60 hover:text-[#F5F5F0] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile Primary" className="mt-8 flex-1">
          <ul className="space-y-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname?.startsWith(`${link.href}/`);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg border px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#D4AF37]"
                        : "border-transparent text-[#F5F5F0] hover:border-[#29292E] hover:bg-[#141417] hover:text-[#F5D77A]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-[#29292E] pt-6">
          <Button
            href="/courses"
            onClick={onClose}
            variant="primary"
            className="w-full justify-center"
          >
            Explore Courses
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <p className="mt-4 text-center text-xs text-[#A1A1AA]">
            {siteConfig.hours}
          </p>
        </div>
      </div>
    </div>
  );
}

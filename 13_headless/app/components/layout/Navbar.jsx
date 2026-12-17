"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig } from "@/app/data/siteData";
import Container from "../common/Container";
import Button from "../common/Button";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState(null);

  const isMobileMenuOpen = mobileOpenPath === pathname;

  const openMenu = () => setMobileOpenPath(pathname);
  const closeMenu = () => setMobileOpenPath(null);

  return (
    <header className="sticky top-0 z-40 border-b border-[#29292E] bg-[#0B0B0D]/85 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-[#F5F5F0] transition-opacity hover:opacity-90"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded border border-[#D4AF37]/60 bg-[#141417] font-serif text-sm font-semibold text-[#D4AF37] transition-colors duration-200 group-hover:border-[#F5D77A] group-hover:bg-[#D4AF37] group-hover:text-[#0B0B0D]">
              DO
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-[0.16em] text-[#F5F5F0]">
                {siteConfig.name}
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA] sm:block">
                Design &amp; Innovation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href || pathname?.startsWith(`${link.href}/`);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                        isActive
                          ? "text-[#D4AF37]"
                          : "text-[#A1A1AA] hover:text-[#F5F5F0]"
                      }`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#D4AF37] transition-all duration-200 ${
                          isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button href="/contact" size="sm" variant="outline">
                Inquire
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>

            <button
              type="button"
              onClick={openMenu}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#29292E] bg-[#141417] text-[#F5F5F0] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] md:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMenu}
        pathname={pathname}
      />
    </header>
  );
}

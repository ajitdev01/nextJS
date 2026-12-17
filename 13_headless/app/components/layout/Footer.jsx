"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  X,
} from "lucide-react";
import {
  siteConfig,
  footerLinks,
  socialLinks,
} from "@/app/data/siteData";
import Container from "../common/Container";

const POLICY_COPY = {
  privacy: {
    title: "Privacy Policy (Placeholder)",
    body: "Dev On respects your privacy. This static showcase does not collect or store personal data on external servers. Inquiries and newsletter signups are handled strictly as frontend demonstrations until connected to a production API.",
  },
  terms: {
    title: "Terms of Use (Placeholder)",
    body: "Course schedules, studio capacities, tuition figures, and gallery archives presented on this platform are illustrative placeholders. Enrollment terms are finalized directly with our admissions office upon formal acceptance.",
  },
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState(null);
  const [activePolicy, setActivePolicy] = useState(null);

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setNewsletterStatus({
      type: "success",
      message: `Subscribed ${trimmed} (frontend preview — no API connected).`,
    });
    setEmail("");
  };

  const currentYear = 2026;

  return (
    <footer className="border-t border-[#29292E] bg-[#0B0B0D] text-[#A1A1AA]">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-[#F5F5F0]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded border border-[#D4AF37]/60 bg-[#141417] font-serif text-sm font-semibold text-[#D4AF37]">
                DO
              </span>
              <div>
                <span className="block font-serif text-lg font-semibold tracking-[0.16em]">
                  {siteConfig.name}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                  Design &amp; Innovation
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {siteConfig.description}
            </p>

            {/* Newsletter UI */}
            <div className="mt-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                Private Salon Dispatch
              </p>
              <p className="mt-1.5 text-xs text-[#A1A1AA]">
                Seasonal lectures, exhibition previews, and cohort openings.
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="mt-3 flex flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="luxury-input flex-1 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] transition-colors hover:bg-[#F5D77A] cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
              {newsletterStatus && (
                <p
                  role="status"
                  className={`mt-2 flex items-center gap-1.5 text-xs ${
                    newsletterStatus.type === "success"
                      ? "text-[#D4AF37]"
                      : "text-rose-400"
                  }`}
                >
                  {newsletterStatus.type === "success" && (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{newsletterStatus.message}</span>
                </p>
              )}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="sm:col-span-6 lg:col-span-2">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-[0.16em] text-[#F5F5F0]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerLinks.explore.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#D4AF37]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs / Important Pages */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-[0.16em] text-[#F5F5F0]">
              Flagship Studios
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerLinks.programs.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#D4AF37]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

            {/* Contact Placeholders & Socials */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-[0.16em] text-[#F5F5F0]">
              Studio Concierge
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <span className="text-[#C4C4CC]">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="text-[#C4C4CC] transition-colors hover:text-[#D4AF37]"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[#C4C4CC] transition-colors hover:text-[#D4AF37]"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock
                  className="h-4 w-4 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <span className="text-[#C4C4CC]">{siteConfig.hours}</span>
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F0]">
                Follow Us
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${social.name} (${social.handle})`}
                    className="inline-flex items-center gap-1 rounded-md border border-[#29292E] bg-[#141417] px-2.5 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Policy Inline Notice */}
        {activePolicy && (
          <div
            role="region"
            aria-label={POLICY_COPY[activePolicy].title}
            className="mt-10 rounded-lg border border-[#D4AF37]/35 bg-[#141417] p-5 text-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-serif text-base font-semibold text-[#F5F5F0]">
                  {POLICY_COPY[activePolicy].title}
                </h4>
                <p className="mt-1.5 leading-relaxed text-[#A1A1AA]">
                  {POLICY_COPY[activePolicy].body}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Dismiss policy notice"
                className="rounded p-1 text-[#A1A1AA] transition-colors hover:text-[#F5F5F0] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#29292E] pt-8 text-xs sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() =>
                setActivePolicy(activePolicy === "privacy" ? null : "privacy")
              }
              className="transition-colors hover:text-[#D4AF37] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() =>
                setActivePolicy(activePolicy === "terms" ? null : "terms")
              }
              className="transition-colors hover:text-[#D4AF37] cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}

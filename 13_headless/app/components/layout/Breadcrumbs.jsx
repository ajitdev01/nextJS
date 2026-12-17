"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const SEGMENT_LABELS = {
  about: "About",
  gallery: "Gallery",
  courses: "Courses",
  contact: "Contact",
};

function formatSegment(segment) {
  if (SEGMENT_LABELS[segment]) {
    return SEGMENT_LABELS[segment];
  }
  return decodeURIComponent(segment)
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function Breadcrumbs({ customLabels = {} }) {
  const pathname = usePathname();

  if (!pathname || pathname === "/") {
    return null;
  }

  const segments = pathname.split("/").filter(Boolean);

  const crumbs = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    const label = customLabels[segment] || formatSegment(segment);
    return {
      href,
      label,
      isCurrent: index === segments.length - 1,
    };
  });

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] sm:gap-2">
        <li>
          <Link
            href="/"
            className="text-[#A1A1AA] transition-colors duration-200 hover:text-[#F5F5F0]"
          >
            Home
          </Link>
        </li>

        {crumbs.map((crumb) => (
          <li key={crumb.href} className="flex items-center gap-1.5 sm:gap-2">
            <ChevronRight
              className="h-3.5 w-3.5 text-[#A1A1AA]/60"
              aria-hidden="true"
            />
            {crumb.isCurrent ? (
              <span
                aria-current="page"
                className="text-[#D4AF37]"
              >
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="text-[#A1A1AA] transition-colors duration-200 hover:text-[#F5F5F0]"
              >
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

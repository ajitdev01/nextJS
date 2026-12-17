"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Clock, BarChart3, ArrowUpRight, X, CheckCircle2, User } from "lucide-react";
import Badge from "../common/Badge";
import Button from "../common/Button";

export default function CourseCard({ course }) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    if (!isDetailsOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsDetailsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDetailsOpen]);

  return (
    <>
      <article className="luxury-card group flex h-full flex-col overflow-hidden">
        {/* Course Cover */}
        <div className="relative aspect-[4/3] overflow-hidden border-b border-[#29292E] bg-[#111115]">
          <Image
            src={course.image}
            alt={course.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute left-4 top-4">
            <Badge variant="gold">{course.category}</Badge>
          </div>
        </div>

        {/* Course Content */}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-3 text-xs text-[#A1A1AA]">
            <span className="inline-flex items-center gap-1.5">
              <BarChart3 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              {course.level}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              {course.duration}
            </span>
          </div>

          <h3 className="mt-4 font-serif text-xl font-semibold text-[#F5F5F0] transition-colors group-hover:text-[#F5D77A]">
            {course.title}
          </h3>

          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A1A1AA]">
            {course.description}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-[#29292E] pt-5">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                Tuition
              </span>
              <span className="font-serif text-lg font-semibold text-[#D4AF37]">
                {course.price}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setIsDetailsOpen(true)}
              >
                Details
              </Button>
              <Button href="/contact" variant="outline" size="sm">
                Enroll
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </article>

      {/* Accessible Course Details Modal */}
      {isDetailsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`course-modal-title-${course.id}`}
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsDetailsOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#29292E] bg-[#141417] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#29292E] pb-5">
              <div>
                <Badge variant="gold">{course.category}</Badge>
                <h3
                  id={`course-modal-title-${course.id}`}
                  className="mt-3 font-serif text-2xl font-semibold text-[#F5F5F0] sm:text-3xl"
                >
                  {course.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsDetailsOpen(false)}
                aria-label="Close course details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#29292E] bg-[#0B0B0D] text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/60 hover:text-[#F5F5F0] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-[#29292E] bg-[#0B0B0D] p-3">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Level
                </span>
                <span className="mt-1 block text-sm font-medium text-[#F5F5F0]">
                  {course.level}
                </span>
              </div>
              <div className="rounded-lg border border-[#29292E] bg-[#0B0B0D] p-3">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Duration
                </span>
                <span className="mt-1 block text-sm font-medium text-[#F5F5F0]">
                  {course.duration}
                </span>
              </div>
              <div className="rounded-lg border border-[#29292E] bg-[#0B0B0D] p-3">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Format
                </span>
                <span className="mt-1 block text-sm font-medium text-[#F5F5F0]">
                  {course.format}
                </span>
              </div>
              <div className="rounded-lg border border-[#29292E] bg-[#0B0B0D] p-3">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Tuition
                </span>
                <span className="mt-1 block font-serif text-base font-semibold text-[#D4AF37]">
                  {course.price}
                </span>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {course.description}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-[#F5F5F0]">
              <User className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span className="text-[#A1A1AA]">Lead Mentor:</span>
              <span className="font-medium">{course.instructor}</span>
            </div>

            <div className="mt-6 rounded-lg border border-[#29292E] bg-[#0B0B0D] p-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                Curriculum Modules
              </h4>
              <ul className="mt-3 space-y-2.5">
                {course.modules.map((mod) => (
                  <li
                    key={mod}
                    className="flex items-start gap-2.5 text-sm text-[#F5F5F0]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col justify-end gap-3 sm:flex-row">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsDetailsOpen(false)}
              >
                Close
              </Button>
              <Button
                href="/contact"
                variant="primary"
                onClick={() => setIsDetailsOpen(false)}
              >
                Request Cohort Admission
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

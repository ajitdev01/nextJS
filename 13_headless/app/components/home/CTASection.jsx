import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import Badge from "../common/Badge";
import Button from "../common/Button";

export default function CTASection({
  badge = "Admissions",
  title = "Begin Your Next Studio Chapter",
  description = "Cohorts are capped at fourteen fellows. Connect with our admissions desk to discuss curriculum alignment, portfolio review, or private studio visits.",
  primaryLabel = "Request Admission",
  primaryHref = "/contact",
  secondaryLabel = "Browse Courses",
  secondaryHref = "/courses",
}) {
  return (
    <section className="relative overflow-hidden bg-[#141417] py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12),transparent_65%)]"
      />

      <Container className="relative">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#D4AF37]/30 bg-[#0B0B0D]/90 p-8 text-center shadow-2xl sm:p-12 lg:p-14">
          {badge && (
            <div className="mb-4">
              <Badge>{badge}</Badge>
            </div>
          )}

          <h2 className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#F5F5F0] sm:text-4xl">
            {title}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#B4B4BE]">
            {description}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Button href={primaryHref} variant="primary" size="lg">
              {primaryLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={secondaryHref} variant="secondary" size="lg">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

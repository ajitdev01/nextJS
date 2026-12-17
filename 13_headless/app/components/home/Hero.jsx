import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Container from "../common/Container";
import Badge from "../common/Badge";
import Button from "../common/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#29292E] bg-[#0B0B0D] py-16 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(212,175,55,0.12),transparent_55%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <div className="lg:col-span-7">
            <Badge className="mb-6">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              2026 Admissions &bull; Katihar &amp; Hybrid
            </Badge>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#F5F5F0] sm:text-5xl lg:text-[3.75rem]">
              Where Quiet Craft Meets{" "}
              <span className="text-gold-gradient italic font-medium">
                Modern Mastery.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B4B4BE] sm:text-lg">
              Dev On is an independent design and innovation studio rooted in
              Katihar, Bihar&mdash;mentoring creators, architects, and digital
              leaders in spatial design, editorial systems, and timeless craft.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button href="/courses" variant="primary" size="lg">
                Explore Programs
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/gallery" variant="secondary" size="lg">
                View Curated Gallery
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#29292E] pt-8 tabular-nums">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#D4AF37] sm:text-3xl">
                  14
                </p>
                <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Fellows Per Cohort
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#F5F5F0] sm:text-3xl">
                  6
                </p>
                <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Signature Studios
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#F5F5F0] sm:text-3xl">
                  15 Yrs
                </p>
                <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Studio Heritage
                </p>
              </div>
            </div>
          </div>

          {/* Framed Architectural Visual */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-lg">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-2xl border border-[#D4AF37]/20"
              />
              <div className="relative overflow-hidden rounded-xl border border-[#29292E] bg-[#141417] shadow-2xl">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/hero-atelier.svg"
                    alt="Dev On flagship salon architectural study"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#29292E] bg-[#141417] px-5 py-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                      Katihar Flagship
                    </p>
                    <p className="mt-0.5 font-serif text-sm text-[#F5F5F0]">
                      Studio I &mdash; Obsidian Atrium
                    </p>
                  </div>
                  <span className="rounded-full border border-[#D4AF37]/30 bg-[#0B0B0D] px-3 py-1 text-[11px] tracking-wide text-[#D4AF37]">
                    Est. 2011
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

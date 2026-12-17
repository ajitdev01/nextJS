import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";

const PILLARS = [
  "Intimate studio cohorts guided by active creative directors",
  "Direct access to 3,400+ tactile stone, metal, and print specimens",
  "Capstone critiques hosted with international luxury houses",
];

export default function AboutPreview() {
  return (
    <section className="border-b border-[#29292E] bg-[#141417] py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-[#29292E] bg-[#0B0B0D]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/about-heritage.svg"
                  alt="Dev On craft and architectural heritage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionTitle
              badge="Our Heritage"
              title="An Independent Academy Built for Depth Over Speed"
              description="Founded in 2011, Dev On bridges architectural rigor, material craft, and contemporary brand leadership. Every studio replaces passive lectures with hands-on prototyping and rigorous salon critique."
            />

            <ul className="mt-8 space-y-3.5">
              {PILLARS.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-3 text-sm text-[#F5F5F0] sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href="/about" variant="outline">
                Discover Our Story
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

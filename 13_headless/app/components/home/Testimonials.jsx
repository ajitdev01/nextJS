import { Quote } from "lucide-react";
import { testimonialsData } from "@/app/data/siteData";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

export default function Testimonials() {
  return (
    <section className="border-b border-[#29292E] bg-[#0B0B0D] py-20 lg:py-24">
      <Container>
        <SectionTitle
          badge="Alumni Voices"
          title="Perspectives From Studio Fellows"
          description="How architects, brand leaders, and creative directors apply Dev On's discipline inside international practices."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonialsData.map((item) => (
            <figure
              key={item.id}
              className="luxury-card flex flex-col justify-between p-7"
            >
              <div>
                <Quote
                  className="h-7 w-7 text-[#D4AF37]/70"
                  aria-hidden="true"
                />
                <blockquote className="mt-5 text-sm leading-relaxed text-[#F5F5F0] sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-[#29292E] pt-5">
                <p className="font-serif text-base font-semibold text-[#F5F5F0]">
                  {item.author}
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{item.role}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.15em] text-[#D4AF37]">
                  {item.program}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

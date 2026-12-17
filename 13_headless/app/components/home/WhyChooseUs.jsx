import { Users, Compass, Layers, Award } from "lucide-react";
import { whyChooseUsItems } from "@/app/data/siteData";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const ICONS = {
  mentorship: Users,
  curriculum: Compass,
  archive: Layers,
  network: Award,
};

export default function WhyChooseUs() {
  return (
    <section className="border-b border-[#29292E] bg-[#0B0B0D] py-20 lg:py-24">
      <Container>
        <SectionTitle
          badge="The Dev On Distinction"
          title="Why Discerning Creators Choose Our Atelier"
          description="Every aspect of our academy is calibrated for intellectual rigor, direct practitioner feedback, and tactile creative mastery."
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUsItems.map((item) => {
            const Icon = ICONS[item.id] || Award;
            return (
              <article
                key={item.id}
                className="luxury-card flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4AF37]">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-xl font-semibold text-[#F5F5F0]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import { Compass, Eye, ShieldCheck, Gem, Users, Sparkles } from "lucide-react";
import PageHeader from "../components/layout/PageHeader";
import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import CTASection from "../components/home/CTASection";
import {
  companyStory,
  coreValues,
  teamData,
  statistics,
} from "../data/siteData";

export const metadata = {
  title: "About",
  description:
    "Discover the story, mission, faculty, and guiding principles behind Dev On.",
};

const VALUE_ICONS = [Compass, Gem, Users, Sparkles];

export default function AboutPage() {
  return (
    <>
      {/* 1. PageHeader & Breadcrumbs */}
      <PageHeader
        badge="Our Heritage"
        title="Crafted for Enduring Mastery"
        description="Since 2011, Dev On has cultivated creative directors, spatial architects, and cultural curators through disciplined mentorship."
      />

      {/* 2. About Introduction */}
      <section className="border-b border-[#29292E] bg-[#0B0B0D] py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionTitle
                badge="The Academy"
                title="Where Studio Practice Meets Academic Rigor"
                description="We founded Dev On as an antidote to hurried online certificates. Here, fellows work side by side with practicing directors inside quiet, materially rich studios."
              />
              <p className="mt-6 text-base leading-relaxed text-[#A1A1AA]">
                Every cohort explores the intersection of physical craft and
                contemporary visual systems. Whether shaping architectural
                light or building heritage brand identities, our fellows leave
                with museum-grade portfolio monographs and lifelong studio peers.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-xl border border-[#29292E] bg-[#141417]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/about-heritage.svg"
                    alt="Dev On architectural heritage study"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Company Story */}
      <section className="border-b border-[#29292E] bg-[#141417] py-16 lg:py-24">
        <Container>
          <SectionTitle
            badge="Chronicle"
            title="Fifteen Years of Atelier Evolution"
            description="From an intimate twelve-seat seminar in SoHo to an international network of executive studios."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {companyStory.map((milestone) => (
              <article
                key={milestone.year}
                className="luxury-card flex flex-col justify-between p-6"
              >
                <div>
                  <span className="font-serif text-3xl font-semibold text-[#D4AF37]">
                    {milestone.year}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#F5F5F0]">
                    {milestone.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {milestone.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Mission and Vision */}
      <section className="border-b border-[#29292E] bg-[#0B0B0D] py-16 lg:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <article className="luxury-card p-8 lg:p-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                Our Mission
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F5F5F0] sm:text-3xl">
                Preserve Craft While Advancing Modern Direction
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                To mentor creative practitioners in timeless design geometry,
                material honesty, and strategic clarity—equipping them to lead
                maisons, architectural practices, and independent studios with
                conviction.
              </p>
            </article>

            <article className="luxury-card p-8 lg:p-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37]">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                Our Vision
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F5F5F0] sm:text-3xl">
                A Global Standard for Thoughtful Luxury Education
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                We envision a cultural landscape where brands, buildings, and
                digital flagships are crafted for longevity rather than noise—led
                by an alumni guild spanning New York, Milan, Zurich, and Tokyo.
              </p>
            </article>
          </div>
        </Container>
      </section>

      {/* 5. Core Values */}
      <section className="border-b border-[#29292E] bg-[#141417] py-16 lg:py-24">
        <Container>
          <SectionTitle
            badge="Principles"
            title="Core Studio Values"
            description="Four foundational commitments that guide every critique, commission, and cohort."
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <article key={value.title} className="luxury-card p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#0B0B0D] text-[#D4AF37]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#F5F5F0]">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. Team Section */}
      <section className="border-b border-[#29292E] bg-[#0B0B0D] py-16 lg:py-24">
        <Container>
          <SectionTitle
            badge="Leadership & Faculty"
            title="Guided by Active Practitioners"
            description="Our chairs and studio directors bring decades of international maison, museum, and architectural leadership."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamData.map((member) => (
              <article
                key={member.id}
                className="luxury-card overflow-hidden"
              >
                <div className="relative aspect-[4/3] border-b border-[#29292E] bg-[#141417]">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-[#F5F5F0]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.15em] text-[#D4AF37]">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Statistics */}
      <section
        aria-label="Academy Metrics"
        className="border-b border-[#29292E] bg-[#141417] py-16 lg:py-20"
      >
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {statistics.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#29292E] bg-[#0B0B0D] p-6 text-center"
              >
                <p className="font-serif text-4xl font-semibold text-[#D4AF37]">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-[#F5F5F0]">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-xs text-[#A1A1AA]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. CTA Section */}
      <CTASection
        badge="Private Tours & Admissions"
        title="Meet Our Faculty in Person"
        description="Schedule a private walkthrough of our Katihar studios and material archive, or explore upcoming executive cohorts."
        primaryLabel="Schedule a Visit"
        primaryHref="/contact"
        secondaryLabel="Explore Courses"
        secondaryHref="/courses"
      />
    </>
  );
}

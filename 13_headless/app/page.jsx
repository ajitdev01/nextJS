import Hero from "./components/home/Hero";
import AboutPreview from "./components/home/AboutPreview";
import FeaturedCourses from "./components/home/FeaturedCourses";
import GalleryPreview from "./components/home/GalleryPreview";
import WhyChooseUs from "./components/home/WhyChooseUs";
import Testimonials from "./components/home/Testimonials";
import CTASection from "./components/home/CTASection";
import Container from "./components/common/Container";
import { statistics } from "./data/siteData";

export const metadata = {
  title: "Home",
  description:
    "Dev On — Luxury design, spatial architecture, and creative leadership education.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedCourses />
      <GalleryPreview />
      <WhyChooseUs />

      {/* 6. Statistics Section */}
      <section
        aria-label="Academy Impact Statistics"
        className="border-b border-[#29292E] bg-[#141417] py-16 lg:py-20"
      >
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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

      <Testimonials />
      <CTASection />
    </>
  );
}

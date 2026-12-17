import PageHeader from "../components/layout/PageHeader";
import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import CourseFilter from "../components/courses/CourseFilter";
import CTASection from "../components/home/CTASection";

export const metadata = {
  title: "Courses",
  description:
    "Explore executive studios and curated courses in luxury brand architecture, architectural lighting, editorial typography, and craft.",
};

export default function CoursesPage() {
  return (
    <>
      {/* 1. PageHeader & Breadcrumbs */}
      <PageHeader
        badge="Our Programs"
        title="Explore Our Courses"
        description="Discover mentor-led studio programs designed to refine creative direction, spatial mastery, and strategic craft."
      />

      {/* 2. Courses Introduction + 3. Interactive Filter & Grid */}
      <section className="border-b border-[#29292E] bg-[#0B0B0D] py-16 lg:py-24">
        <Container>
          <div className="mb-12">
            <SectionTitle
              badge="2026 Academic Catalogue"
              title="Six Disciplines of Modern Luxury"
              description="Each studio blends weekly seminar critiques, physical material study, and a culminating capstone presented to visiting industry leaders. Tuition figures below serve as cohort placeholders."
            />
          </div>

          <CourseFilter />
        </Container>
      </section>

      {/* 4. CTA Section */}
      <CTASection
        badge="Admissions Advisory"
        title="Unsure Which Studio Fits Your Practice?"
        description="Share your background and creative goals with our admissions chair for personalized program guidance."
        primaryLabel="Speak With Admissions"
        primaryHref="/contact"
        secondaryLabel="About Our Faculty"
        secondaryHref="/about"
      />
    </>
  );
}

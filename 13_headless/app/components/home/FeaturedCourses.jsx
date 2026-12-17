import { ArrowUpRight } from "lucide-react";
import { coursesData } from "@/app/data/siteData";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import CourseCard from "../courses/CourseCard";

export default function FeaturedCourses() {
  const featured = coursesData.filter((course) => course.featured).slice(0, 3);

  return (
    <section className="border-b border-[#29292E] bg-[#0B0B0D] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            badge="Curriculum"
            title="Featured Executive Studios"
            description="Focused, mentor-led programs engineered for designers, architects, and creative leads seeking enduring mastery."
          />
          <div className="shrink-0">
            <Button href="/courses" variant="outline">
              All Courses
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </Container>
    </section>
  );
}

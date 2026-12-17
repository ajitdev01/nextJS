"use client";

import { useMemo, useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import { coursesData } from "@/app/data/siteData";
import Button from "../common/Button";
import CourseCard from "./CourseCard";

const CATEGORIES = [
  "All",
  "Brand & Strategy",
  "Architecture",
  "Visual Direction",
  "Craftsmanship",
];

export default function CourseFilter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return coursesData.filter((course) => {
      const matchesCategory =
        activeCategory === "All" || course.category === activeCategory;
      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        course.level.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
  };

  return (
    <div>
      {/* Search and Category Controls */}
      <div className="flex flex-col gap-5 rounded-xl border border-[#29292E] bg-[#141417] p-5 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Course categories"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#0B0B0D]"
                    : "border-[#29292E] bg-[#0B0B0D] text-[#A1A1AA] hover:border-[#D4AF37]/50 hover:text-[#F5F5F0]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
            aria-hidden="true"
          />
          <label htmlFor="course-search-input" className="sr-only">
            Search courses
          </label>
          <input
            id="course-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search studio, mentor, level..."
            className="luxury-input py-2.5 pl-10 pr-9 text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear course search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#A1A1AA] hover:text-[#F5F5F0] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
        <span>
          Showing {filteredCourses.length} of {coursesData.length} Studios
        </span>
        {(activeCategory !== "All" || searchQuery) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#D4AF37] transition-colors hover:text-[#F5D77A] cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Course Grid or Empty Search State */}
      {filteredCourses.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-[#29292E] bg-[#141417] px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#0B0B0D] text-[#D4AF37]">
            <SearchX className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-serif text-2xl font-semibold text-[#F5F5F0]">
            No Matching Studios Found
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
            We could not find any courses matching &ldquo;{searchQuery}&rdquo;
            within the {activeCategory} track.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-6"
            onClick={resetFilters}
          >
            Reset Search &amp; Filters
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

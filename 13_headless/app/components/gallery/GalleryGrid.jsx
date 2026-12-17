"use client";

import { useMemo, useState, useCallback } from "react";
import Image from "next/image";
import { Maximize2, SearchX } from "lucide-react";
import { galleryData } from "@/app/data/siteData";
import Container from "../common/Container";
import Badge from "../common/Badge";
import Button from "../common/Button";
import GalleryFilter from "./GalleryFilter";
import Lightbox from "./Lightbox";

const CATEGORIES = ["All", "Architecture", "Studios", "Workshops", "Exhibitions"];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return galleryData.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.caption.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handlePrevious = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <section className="bg-[#0B0B0D] py-16 lg:py-24">
      <Container>
        <GalleryFilter
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={(category) => {
            setActiveCategory(category);
            setLightboxIndex(null);
          }}
          searchQuery={searchQuery}
          onSearchChange={(val) => {
            setSearchQuery(val);
            setLightboxIndex(null);
          }}
          totalCount={filteredItems.length}
        />

        {filteredItems.length === 0 ? (
          <div className="mt-14 flex flex-col items-center justify-center rounded-xl border border-[#29292E] bg-[#141417] px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#0B0B0D] text-[#D4AF37]">
              <SearchX className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-[#F5F5F0]">
              No Archive Works Found
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
              No gallery entries match your current category or filter query.
              Reset filters to inspect the full collection.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-6"
              onClick={resetFilters}
            >
              Reset Gallery Filters
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <article
                key={item.id}
                className="luxury-card group overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="block w-full text-left focus-visible:outline-none cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-[#29292E] bg-[#141417]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#F5D77A]">
                        Inspect Work
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0B0B0D]/90 text-[#D4AF37]">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <Badge variant="outline">{item.category}</Badge>
                      <span className="text-xs text-[#A1A1AA]">{item.year}</span>
                    </div>

                    <h2 className="mt-4 font-serif text-xl font-semibold text-[#F5F5F0] transition-colors group-hover:text-[#D4AF37]">
                      {item.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.caption}
                    </p>
                    <p className="mt-4 text-xs uppercase tracking-[0.14em] text-[#D4AF37]">
                      {item.location}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </Container>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={handleClose}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </section>
  );
}

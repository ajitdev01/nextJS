"use client";

import { Search, X } from "lucide-react";

export default function GalleryFilter({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalCount,
}) {
  return (
    <div className="flex flex-col gap-5 border-b border-[#29292E] pb-8 lg:flex-row lg:items-center lg:justify-between">
      {/* Category Pills */}
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "border-[#D4AF37] bg-[#D4AF37] text-[#0B0B0D]"
                  : "border-[#29292E] bg-[#141417] text-[#A1A1AA] hover:border-[#D4AF37]/50 hover:text-[#F5F5F0]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Search & Count */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
            aria-hidden="true"
          />
          <label htmlFor="gallery-search" className="sr-only">
            Filter gallery works
          </label>
          <input
            id="gallery-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter by title or city..."
            className="luxury-input py-2 pl-10 pr-9 text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear gallery search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#A1A1AA] hover:text-[#F5F5F0] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <p className="text-xs uppercase tracking-[0.16em] text-[#A1A1AA] sm:whitespace-nowrap">
          {totalCount} {totalCount === 1 ? "Work" : "Works"}
        </p>
      </div>
    </div>
  );
}

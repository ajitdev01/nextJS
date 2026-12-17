import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { galleryData } from "@/app/data/siteData";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import Badge from "../common/Badge";

export default function GalleryPreview() {
  const previewItems = galleryData.slice(0, 4);

  return (
    <section className="border-b border-[#29292E] bg-[#141417] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            badge="Visual Archive"
            title="Inside Our Studios & Exhibitions"
            description="Selected architectural commissions, material studies, and seasonal salon critiques from our New York and European campuses."
          />
          <div className="shrink-0">
            <Button href="/gallery" variant="outline">
              Explore Full Gallery
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {previewItems.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="luxury-card group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-[#29292E] bg-[#0B0B0D]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <Badge variant="outline" className="mb-3">
                    {item.category}
                  </Badge>
                  <h3 className="font-serif text-lg font-semibold text-[#F5F5F0] transition-colors group-hover:text-[#D4AF37]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs text-[#A1A1AA]">
                  {item.location} &middot; {item.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

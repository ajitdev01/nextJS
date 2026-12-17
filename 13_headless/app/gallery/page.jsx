import PageHeader from "../components/layout/PageHeader";
import GalleryGrid from "../components/gallery/GalleryGrid";

export const metadata = {
  title: "Gallery",
  description:
    "Explore Dev On architectural spaces, material archives, studio workshops, and seasonal exhibitions.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        badge="Visual Archive"
        title="Curated Studio Gallery"
        description="Architectural installations, tactile material archives, and fellow thesis critiques from our New York and European campuses."
      />
      <GalleryGrid />
    </>
  );
}

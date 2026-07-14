import type { Metadata } from "next";

import { CTASection } from "@/components/sections/cta-section";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View the Serenity Spa atmosphere, including treatment rooms, bathing spaces, and recovery lounges.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="A visual quiet you can feel."
        description="Explore the rooms, textures, and light that shape the Serenity Spa experience."
      />
      <GalleryGrid showHeading={false} />
      <CTASection />
    </>
  );
}

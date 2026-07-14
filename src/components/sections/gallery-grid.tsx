import Image from "next/image";

import { galleryImages } from "@/data/gallery";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

type GalleryGridProps = {
  showHeading?: boolean;
};

export function GalleryGrid({ showHeading = true }: GalleryGridProps) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      {showHeading ? (
        <SectionHeading
          eyebrow="Gallery"
          title="Spaces designed for exhale."
          description="Soft mineral light, botanical textures, private rooms, and quiet details create the Serenity Spa atmosphere."
        />
      ) : null}
      <div className={showHeading ? "mt-12 grid gap-4 md:grid-cols-6" : "grid gap-4 md:grid-cols-6"}>
        {galleryImages.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 0.04}
            className={
              index === 0 || index === 3
                ? "md:col-span-3"
                : "md:col-span-3 lg:col-span-2"
            }
          >
            <figure className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/80 to-transparent p-5 text-white">
                <p className="text-xs uppercase tracking-[0.24em] text-amber-100">
                  {item.category}
                </p>
                <p className="mt-2 font-serif text-2xl">{item.title}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

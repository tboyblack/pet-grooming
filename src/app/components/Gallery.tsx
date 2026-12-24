import { siteConfig } from '../data/site';
import Image from 'next/image';

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold tracking-tight">Recent Grooms</h2>
      <p className="mt-2 text-center text-sm text-stone-600">
        Real pups groomed right at home in Boca Raton.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {siteConfig.gallery.map((photo) => (
          <figure
            key={photo.src}
            className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
          >
            <div className="relative aspect-square overflow-hidden bg-stone-100">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <figcaption className="p-3 text-center text-xs font-medium text-stone-700">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
import { siteConfig } from '../data/site';
import Image from 'next/image';

export default function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="container-shell section-pad">
      <div className="section-heading">
        <p className="section-kicker">Fresh from the van</p>
        <h2 id="gallery-heading">Recent dog grooming results</h2>
        <p>Real pups groomed right at home in Boca Raton.</p>
      </div>
      <div className="gallery-grid">
        {siteConfig.gallery.map((photo) => (
          <figure key={photo.src} className="gallery-card">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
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
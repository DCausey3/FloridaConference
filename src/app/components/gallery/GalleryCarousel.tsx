'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { featuredPhotos, photos } from '../../../lib/gallery';
import Lightbox from './Lightbox';

export default function GalleryCarousel() {
  const featured = featuredPhotos();
  const slides = (featured.length ? featured : photos).slice(0, 10);
  const [emblaRef, embla] = useEmblaCarousel({ loop: slides.length > 3, align: 'start' });
  const [selected, setSelected] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on('select', onSelect);
    return () => {
      embla.off('select', onSelect);
    };
  }, [embla, onSelect]);

  if (slides.length === 0) return null;

  return (
    <section className="bg-white py-24" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C9A227]/40 bg-[#C9A227]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#8a6d12]">
              <Images className="h-3.5 w-3.5" /> Gallery
            </div>
            <h2 id="gallery-heading" className="font-serif text-4xl text-[#0B214A]">Moments from the Conference</h2>
            <p className="mt-2 text-lg text-gray-600">Fellowship, worship, and service across the Florida Conference.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              className="rounded-full border border-[#0B214A]/20 p-3 text-[#0B214A] transition-colors hover:bg-[#0B214A] hover:text-white"
              aria-label="Previous photos"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              className="rounded-full border border-[#0B214A]/20 p-3 text-[#0B214A] transition-colors hover:bg-[#0B214A] hover:text-white"
              aria-label="Next photos"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-4 flex">
            {slides.map((photo, i) => (
              <div key={photo.src} className="min-w-0 flex-[0_0_85%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C9A227]"
                  aria-label={`Open photo: ${photo.caption ?? photo.alt}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {photo.caption && (
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-left text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      {photo.caption}
                    </span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {slides.length > 1 && (
          <div className="mt-6 flex justify-center gap-2" aria-label="Gallery carousel position">
            {embla?.scrollSnapList().map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => embla.scrollTo(i)}
                aria-label={`Go to photo group ${i + 1}`}
                aria-current={i === selected}
                className={`h-2 rounded-full transition-all ${i === selected ? 'w-6 bg-[#C9A227]' : 'w-2 bg-gray-300'}`}
              />
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B214A] px-8 py-3.5 font-semibold text-white transition-colors hover:bg-[#1a3a6b]"
          >
            View Full Gallery <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <Lightbox photos={slides} index={lightbox} onIndexChange={setLightbox} />
    </section>
  );
}

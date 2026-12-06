'use client';

import { useMemo, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Images, Camera } from 'lucide-react';
import { albums, photos } from '../../../lib/gallery';
import Lightbox from './Lightbox';

export default function GalleryGrid() {
  const [active, setActive] = useState('all');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = useMemo(
    () => (active === 'all' ? photos : photos.filter((photo) => photo.album === active)),
    [active]
  );
  const usedAlbums = albums.filter((album) => photos.some((photo) => photo.album === album.id));

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0]">
        <section
          className="relative overflow-hidden text-white"
          style={{
            background:
              'radial-gradient(circle at 80% 0%, rgba(201,162,39,0.25) 0%, transparent 45%), radial-gradient(circle at 0% 100%, rgba(155,28,46,0.3) 0%, transparent 45%), #0B214A',
          }}
        >
          <div className="mx-auto max-w-7xl px-6 py-16 text-center md:py-24">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C9A227]/40 bg-[#C9A227]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C9A227]">
              <Images className="h-3.5 w-3.5" /> Photo Gallery
            </div>
            <h1 className="font-serif text-5xl font-bold md:text-6xl">Moments Together</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-200">
              A look at fellowship, worship, and service across the Florida Conference Lay Organization.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-6 py-12">
          {photos.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-[#C9A227]/50 bg-white/70 p-16 text-center">
              <Camera className="mx-auto mb-4 h-12 w-12 text-[#C9A227]" />
              <h2 className="font-serif text-2xl font-bold text-[#0B214A]">Photos are on the way</h2>
              <p className="mt-2 text-gray-600">Check back soon for photos from our latest events.</p>
            </div>
          ) : (
            <>
              {usedAlbums.length > 1 && (
                <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter photo albums">
                  {[{ id: 'all', title: 'All Photos' }, ...usedAlbums].map((album) => (
                    <button
                      key={album.id}
                      type="button"
                      aria-pressed={active === album.id}
                      onClick={() => {
                        setActive(album.id);
                        setLightbox(null);
                      }}
                      className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                        active === album.id
                          ? 'bg-[#0B214A] text-white shadow-md'
                          : 'border border-[#0B214A]/15 bg-white text-[#0B214A] hover:border-[#C9A227]'
                      }`}
                    >
                      {album.title}
                    </button>
                  ))}
                </div>
              )}

              <p className="mb-6 text-center text-sm text-gray-500">
                {visible.length} photo{visible.length === 1 ? '' : 's'}
              </p>
              <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                {visible.map((photo, i) => (
                  <motion.button
                    key={photo.src}
                    type="button"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: Math.min(i % 6, 5) * 0.05 }}
                    onClick={() => setLightbox(i)}
                    className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-gray-200 shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C9A227]"
                    aria-label={`Open photo: ${photo.caption ?? photo.alt}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full transition-transform duration-700 group-hover:scale-105"
                    />
                    {photo.caption && (
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-left text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        {photo.caption}
                      </span>
                    )}
                  </motion.button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      <Lightbox photos={visible} index={lightbox} onIndexChange={setLightbox} />
    </MotionConfig>
  );
}

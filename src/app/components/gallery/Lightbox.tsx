'use client';

import { useEffect, useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../../../lib/gallery';

type Props = {
  photos: GalleryPhoto[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

export default function Lightbox({ photos, index, onIndexChange }: Props) {
  const open = index !== null;
  const touchStartX = useRef<number | null>(null);

  const go = (delta: number) => {
    if (index === null || photos.length === 0) return;
    onIndexChange((index + delta + photos.length) % photos.length);
  };

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, index, photos.length]);

  const photo = index !== null ? photos[index] : null;

  return (
    <Dialog.Root open={open} onOpenChange={(isOpen) => !isOpen && onIndexChange(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed inset-0 z-[101] flex flex-col items-center justify-center p-4 outline-none sm:p-8"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const dx = event.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchStartX.current = null;
          }}
        >
          <Dialog.Title className="sr-only">{photo?.caption ?? photo?.alt ?? 'Photo'}</Dialog.Title>
          <Dialog.Description className="sr-only">
            Photo {index !== null ? index + 1 : 0} of {photos.length}. Use the arrow keys to move between photos.
          </Dialog.Description>

          {photo && (
            <figure className="flex max-h-full max-w-full flex-col items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.alt} className="max-h-[78vh] max-w-full rounded-lg object-contain shadow-2xl" />
              <figcaption className="mt-4 text-center text-white">
                {photo.caption && <p className="text-lg font-semibold">{photo.caption}</p>}
                <p className="mt-1 text-xs tracking-widest text-white/60">
                  {index! + 1} / {photos.length}
                </p>
              </figcaption>
            </figure>
          )}

          <Dialog.Close
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/25"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </Dialog.Close>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/25 sm:left-6"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/25 sm:right-6"
                aria-label="Next photo"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

'use client';

import { useCallback, useEffect, useState, type ComponentProps } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ChristmasHero from './ChristmasHero';
import { Hero } from './Hero';
import { isChristmasActive } from '../../lib/christmasFellowship';

const AUTO_MS = 9000;

type Props = { onNavigate: ComponentProps<typeof Hero>['onNavigate'] };

export default function HeroCarousel({ onNavigate }: Props) {
  const [xmasActive, setXmasActive] = useState(true);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [userTookOver, setUserTookOver] = useState(false);

  useEffect(() => {
    setXmasActive(isChristmasActive());
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const slideCount = xmasActive ? 2 : 1;

  const go = useCallback(
    (next: number) => {
      setUserTookOver(true);
      setIndex(((next % slideCount) + slideCount) % slideCount);
    },
    [slideCount]
  );

  useEffect(() => {
    if (slideCount < 2 || paused || reduceMotion || userTookOver) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % slideCount), AUTO_MS);
    return () => clearTimeout(id);
  }, [index, slideCount, paused, reduceMotion, userTookOver]);

  useEffect(() => {
    if (index >= slideCount) setIndex(0);
  }, [index, slideCount]);

  const slideClass = (i: number) =>
    `col-start-1 row-start-1 flex flex-col transition-[opacity,visibility] duration-700 ${
      i === index ? 'visible opacity-100' : 'invisible opacity-0'
    }`;

  return (
    <section
      className="relative bg-[#0B214A]"
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="grid">
        {xmasActive && (
          <div className={slideClass(0)} aria-hidden={index !== 0} aria-roledescription="slide" aria-label="1 of 2">
            <ChristmasHero />
          </div>
        )}
        <div
          className={slideClass(xmasActive ? 1 : 0)}
          aria-hidden={index !== (xmasActive ? 1 : 0)}
          aria-roledescription="slide"
          aria-label={xmasActive ? '2 of 2' : '1 of 1'}
        >
          <Hero
            key={`main-hero-${index === (xmasActive ? 1 : 0) ? 'active' : 'inactive'}`}
            onNavigate={onNavigate}
            part="banner"
          />
        </div>
      </div>

      {slideCount > 1 && (
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 rounded-full bg-black/40 px-2 py-1.5 backdrop-blur sm:right-6">
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          {Array.from({ length: slideCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? 'w-7 bg-[#C9A227]' : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}

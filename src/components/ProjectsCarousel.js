// components/ProjectsCarousel.js
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function ProjectsCarousel({
  slides,
  interval = 5000,     // ms per slide
  onSlideChange,        // callback(index)
  className = "",
}) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0); // 0..1
  const rafRef = useRef(null);
  const startRef = useRef(null);
  const pausedRef = useRef(false);

  // Drive progress with rAF for smoothness
  useEffect(() => {
    const tick = (ts) => {
      if (pausedRef.current) {
        startRef.current = ts - progress * interval; // keep progress pinned while paused
      } else {
        if (!startRef.current) startRef.current = ts;
        const elapsed = ts - startRef.current;
        const p = Math.min(1, elapsed / interval);
        setProgress(p);
        if (p >= 1) {
          const next = (index + 1) % slides.length;
          setIndex(next);
          setProgress(0);
          startRef.current = ts; // restart for next slide
          onSlideChange?.(next);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [index, interval, slides.length, onSlideChange, progress]);

  const goTo = (i) => {
    setIndex(i);
    setProgress(0);
    startRef.current = null;
    onSlideChange?.(i);
  };

  const prev = () => goTo((index - 1 + slides.length) % slides.length);
  const next = () => goTo((index + 1) % slides.length);

  return (
    <div
      className={`relative w-full h-[600px] overflow-hidden rounded-xl ${className}`}
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
      aria-roledescription="carousel"
    >
      {/* Current slide */}
      <div className="absolute inset-0">
        <Image
          key={slides[index].image}
          src={slides[index].image}
          alt={slides[index].alt ?? slides[index].title ?? "carousel image"}
          fill
          sizes="(max-width: 1024px) 100vw, 700px"
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full"
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full"
        aria-label="Next slide"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2 bg-white/60"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Progress bar (outside the SVG) */}
      <div className="absolute left-0 right-0 bottom-0 h-1 bg-black/40">
        <div className="h-full bg-white" style={{ width: `${progress * 100}%` }} />
      </div>

      {/* Expose progress & index via render prop-style return value if needed */}
      <div className="sr-only" aria-live="polite">
        Slide {index + 1} of {slides.length}
      </div>

      {/* Let parent read progress via a hidden data-attr if desired */}
      <div data-carousel-progress={progress} data-carousel-index={index} />
    </div>
  );
}

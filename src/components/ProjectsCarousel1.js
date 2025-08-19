"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/** --- Tiny inline banner (swap with your own if you have it) --- */
function ProjectsProgressBanner1({ title, subtitle, progress }) {
  return (
    <div className="w-full rounded-2xl bg-black text-white p-5 md:p-6" aria-live="polite">
      <div className="text-xl md:text-2xl font-semibold">{title}</div>
      <div className="text-sm md:text-base opacity-80 mt-1">{subtitle}</div>
      <div className="mt-4 h-1.5 w-full bg-white/20 rounded-full">
        <div
          className="h-full bg-white rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${Math.max(0, Math.min(1, progress)) * 100}%` }}
        />
      </div>
    </div>
  );
}

// Progress banner with full-cover gradient progress bar
function ProjectsProgressBanner({ title, subtitle, progress }) {
  const gradient = ["#200329", "#A50033"]; // your colors
  const inset = 14; // px padding from the outer block (tweak as you like)

  // clamp progress 0..1
  const pct = Math.max(0, Math.min(1, progress)) * 100;

  return (
    <div
      className="relative w-full rounded-4xl bg-black text-white p-5 md:p-6 overflow-hidden"
      aria-live="polite"
    >
      {/* Full-cover progress background with small inset */}
      <div
        className="absolute rounded-3xl overflow-hidden"
        style={{
          top: inset,
          right: inset,
          bottom: inset,
          left: inset,
          // background: "rgba(255,255,255,0.08)", // track color behind the fill
        }}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        aria-label="Project progress"
      >
        {/* Fill */}
        <div
          className="h-full"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${gradient[0]}, ${gradient[1]})`,
          }}
        />
        {/* subtle inner border (optional) */}
        {/* <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/15" /> */}
      </div>

      {/* Content stays above the bar */}
      <div className="relative z-10">
        <div className="text-xl md:text-2xl font-semibold text-center">{title}</div>
        <div className="text-xl md:text-2xl font-semibold opacity-100 mt-1 text-center">{subtitle}</div>
      </div>
    </div>
  );
}


/** --- Slides --- */
const slides = [
  {
    id: "s1",
    image: "/projects/image 1.png",
    title: "Revolutionizing Kitchen Technology",
    subtitle: "A Case Study on Smart Fridges",
  },
  {
    id: "s2",
    image: "/projects/image 2.png",
    title: "Scaling Fintech Experiences",
    subtitle: "Faster onboarding, fewer drop-offs",
  },
  {
    id: "s3",
    image: "/projects/image 3.png",
    title: "Healthcare, Reimagined",
    subtitle: "Connected patient portals that people use",
  },
];

export default function ProjectsCarousel() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);
  const total = slides.length;

  // autoplay
  const intervalRef = useRef(null);
  const interval = 4000;

  /** Center the i-th child within the scroll container */
  const scrollTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[i];
    if (!child) return;

    const left = child.offsetLeft - (track.clientWidth - child.clientWidth) / 2;
    track.scrollTo({ left, behavior: "smooth" });
  }, []);

  /** Observe which card is most visible and update index */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const newIndex = Array.from(track.children).indexOf(visible.target);
        if (newIndex !== -1) setIndex(newIndex);
      },
      { root: track, threshold: [0.6] }
    );

    Array.from(track.children).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /** Keyboard arrows */
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") {
        const next = Math.min(total - 1, index + 1);
        setIndex(next);
        scrollTo(next);
      }
      if (e.key === "ArrowLeft") {
        const prev = Math.max(0, index - 1);
        setIndex(prev);
        scrollTo(prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [index, total, scrollTo]);

  /** Autoplay */
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const next = (index + 1) % total;
      setIndex(next);
      scrollTo(next);
    }, interval);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [index, total, scrollTo]);

  /** Jump + restart autoplay */
  const jumpTo = (i) => {
    setIndex(i);
    scrollTo(i);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const next = (i + 1) % total;
      setIndex(next);
      scrollTo(next);
    }, interval);
  };

  return (
    <section className="w-full flex flex-col items-center">
      <div className="w-full max-w-[700px]">
        <ProjectsProgressBanner
          title={slides[index].title}
          subtitle={slides[index].subtitle}
          progress={(index + 1) / total}
        />
      </div>

      <div className="my-6 w-full max-w-[1400px]">
        <div
          ref={trackRef}
          className="
            relative flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory
            px-6 md:px-8 lg:px-10
            [-ms-overflow-style:none] [scrollbar-width:none]
            md:[mask-image:linear-gradient(to_right,transparent,black_40px,black_calc(100%-40px),transparent)]
            md:[-webkit-mask-image:linear-gradient(to_right,transparent,black_40px,black_calc(100%-40px),transparent)]
          "
          style={{ scrollbarWidth: "none" }}
        >
          {slides.map((s, i) => (
            <div
              key={s.id}
              className="
                basis-[100%] md:basis-[70%] lg:basis-[62%]
                shrink-0 snap-center transition-transform duration-300
              "
            >
              <div
                className={`h-[300px] md:h-[500px] w-full relative rounded-4xl overflow-hidden shadow bg-black
                  ${i === index ? "scale-100" : "scale-[1] opacity-95"}`}
              >
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-contain md:object-cover"
                  priority={i === 0}
                />
              </div>
            </div>
          ))}

          {/* Left / Right overlay buttons */}
          {/* <button
            aria-label="Previous slide"
            onClick={() => jumpTo(Math.max(0, index - 1))}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white
                       shadow px-3 py-2 text-sm"
          >
            Prev
          </button>
          <button
            aria-label="Next slide"
            onClick={() => jumpTo(Math.min(total - 1, index + 1))}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white
                       shadow px-3 py-2 text-sm"
          >
            Next
          </button> */}
        </div>

        {/* Dots */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => jumpTo(i)}
              className={`h-2.5 w-2.5 rounded-full transition
                ${i === index ? "bg-black" : "bg-gray-300 hover:bg-gray-400"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

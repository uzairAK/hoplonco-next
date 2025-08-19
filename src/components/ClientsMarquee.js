// app/components/ClientsMarquee.jsx
"use client";

import Image from "next/image";
import PropTypes from "prop-types";

function Row({ track, speedSec, reverse }) {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

      {/* Track */}
      <div
        className={`marquee ${reverse ? "animate-marquee-reverse" : "animate-marquee"} gap-4`}
        style={{ "--duration": `${speedSec}s` }}
      >
        {track.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="shrink-0 px-8 py-2 rounded-full bg-gray-200 border border-[#F5F5F5] flex items-center justify-center w-40 md:w-48"
          >
            <img src={src} />
            {/* <Image
              src={src}
              width={150}
              height={64}
              alt="client"
              className="object-contain"
            /> */}
          </div>
        ))}
      </div>
    </div>
  );
}

Row.propTypes = {
  track: PropTypes.arrayOf(PropTypes.string).isRequired,
  speedSec: PropTypes.number.isRequired,
  reverse: PropTypes.bool,
};

export default function ClientsMarquee({ logos = [], speedSec = 22 }) {
  const track = [...logos, ...logos]; // duplicate for seamless loop
  return (
    <div className="max-w-[1400px] space-y-6 mx-auto">
      <Row track={track} speedSec={speedSec} reverse={false} />
      <Row track={track} speedSec={speedSec} reverse />
    </div>
  );
}

ClientsMarquee.propTypes = {
  logos: PropTypes.arrayOf(PropTypes.string),
  /** seconds for one full loop (lower = faster) */
  speedSec: PropTypes.number,
};

"use client";

import Image from "next/image";

function Circle({ children }) {
  return (
    <div className="border-2 border-dashed border-gray-300 rounded-full w-24 h-24 md:w-28 md:h-28 flex flex-col items-center justify-center bg-[#F5F5F5]">
      {children}
    </div>
  );
}

export default function Column({ items = [], reverse = false, duration = 28 }) {
  const loop = [...items, ...items]; // seamless loop
  return (
    <div
      className="relative h-[560px] w-[160px] md:w-[200px] overflow-hidden
                 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]
                 [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
      style={{ "--marquee-duration": `${duration}s` }}
    >
      <ul className={`flex flex-col items-center gap-6 ${reverse ? "animate-marqueeYReverse" : "animate-marqueeY"}`}>
        {loop.map((item, i) => (
          <li key={i} className="flex flex-col items-center text-center">
            <Circle>
              {/* replace with your SVGs; emoji placeholder here */}
              <span className="text-3xl select-none"><Image src={`/industries/industry-${item.icon}.png`} width={32} height={32} alt={item.label+i} /></span>
            <span className="mt-2 text-[13px] break-all text-[#6D6D6D] leading-tight max-w-[5rem]">
              {item.label}
            </span>
            </Circle>
          </li>
        ))}
      </ul>
    </div>
  );
}

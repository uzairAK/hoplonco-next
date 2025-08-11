// // ProjectsProgressBanner.js
// import React from "react";

// export default function ProjectsProgressBanner(props) {
//   return (
//     <svg
//       viewBox="0 0 1100 178"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//       {...props}
//     >
//       {/* Background */}
//       <rect width="1100" height="178" rx="50" fill="black" />

//       {/* Gradient block */}
//       <rect
//         x="26"
//         y="23"
//         width="321"
//         height="132"
//         rx="37"
//         fill="url(#paint0_linear)"
//       />

//       {/* Text */}
//       <text
//         x="180"
//         y="80"
//         fill="white"
//         fontSize="48"
//         fontFamily="sans-serif"
//         fontWeight="bold"
//       >
//         Revolutionizing Kitchen Technology
//       </text>

//       <text
//         x="260"
//         y="140"
//         fill="white"
//         fontSize="48"
//         fontFamily="sans-serif"
//       >
//         A Case Study on Smart Fridges
//       </text>

//       {/* Gradient Definition */}
//       <defs>
//         <linearGradient
//           id="paint0_linear"
//           x1="48.7408"
//           y1="34.8012"
//           x2="156.707"
//           y2="205.762"
//           gradientUnits="userSpaceOnUse"
//         >
//           <stop stopColor="#200329" />
//           <stop offset="1" stopColor="#A50033" />
//         </linearGradient>
//       </defs>
//     </svg>
//   );
// }


// Dynamic
// "use client";
// import React from "react";
// import PropTypes from "prop-types";

// export default function ProjectsProgressBanner({
//   title,
//   subtitle,
//   progress = 0,
//   gradient = ["#200329", "#A50033"],
//   ...props
// }) {
//   const p = Math.max(0, Math.min(1, progress));
//   const barX = 26;
//   const barY = 160;
//   const barW = 1100 - barX * 2;
//   const barH = 8;

//   return (
//     <svg
//       viewBox="0 0 1100 178"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden={props["aria-hidden"] ?? false}
//       role="img"
//       {...props}
//     >
//       <title>{title}{subtitle ? ` — ${subtitle}` : ""}</title>

//       {/* Background */}
//       <rect width="1100" height="178" rx="50" fill="black" />

//       {/* Gradient block */}
//       <rect x="26" y="23" width="321" height="132" rx="37" fill="url(#paint0_linear)" />

//       {/* Text */}
//       <text x="180" y="80" fill="white" fontSize="48" fontFamily="sans-serif" fontWeight="bold">
//         {title}
//       </text>

//       {subtitle && (
//         <text x="180" y="133" fill="white" fontSize="28" fontFamily="sans-serif" opacity="0.9">
//           {subtitle}
//         </text>
//       )}

//       {/* Progress bar */}
//       <rect x={barX} y={barY} width={barW} height={barH} rx="4" fill="#2A2A2A" />
//       <rect x={barX} y={barY} width={barW * p} height={barH} rx="4" fill="white" />

//       <defs>
//         <linearGradient id="paint0_linear" x1="48.7408" y1="34.8012" x2="156.707" y2="205.762" gradientUnits="userSpaceOnUse">
//           <stop stopColor={gradient[0]} />
//           <stop offset="1" stopColor={gradient[1]} />
//         </linearGradient>
//       </defs>
//     </svg>
//   );
// }

// ProjectsProgressBanner.propTypes = {
//   title: PropTypes.string.isRequired,
//   subtitle: PropTypes.string,
//   progress: PropTypes.number,
//   gradient: PropTypes.arrayOf(PropTypes.string),
// };


// ProjectsProgressBanner.jsx
"use client";
import React from "react";

export default function ProjectsProgressBanner({
  title,
  subtitle,
  slideIndex = 0,    // <-- used to restart the animation
  durationMs = 4000,
  gradient = ["#200329", "#A50033"],
  ...props
}) {
  const barX = 26;
  const barY = 160;
  const barW = 1100 - barX * 2;
  const barH = 8;

  return (
    <svg
      viewBox="0 0 1100 178"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={props["aria-hidden"] ?? false}
      role="img"
      aria-label={`${title}${subtitle ? " — " + subtitle : ""}`}
      {...props}
    >
      {/* Inline CSS so it works inside the SVG */}
      <style>{`
        @keyframes bannerFill {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        .progress-fill {
          transform-origin: 0 0;
          animation: bannerFill ${durationMs}ms linear forwards;
        }
      `}</style>

      {/* <title>{title}{subtitle ? ` — ${subtitle}` : ""}</title> */}

      <rect width="1100" height="178" rx="50" fill="black" />
      <rect x="26" y="23" width="321" height="132" rx="37" fill="url(#paint0_linear)" />

      <text x="180" y="80" fill="white" fontSize="48" fontFamily="sans-serif" fontWeight="bold">
        {title}
      </text>
      {subtitle && (
        <text x="180" y="133" fill="white" fontSize="28" fontFamily="sans-serif" opacity="0.9">
          {subtitle}
        </text>
      )}

      {/* Progress bar */}
      <g transform={`translate(${barX} ${barY})`}>
        <rect width={barW} height={barH} rx="4" fill="#2A2A2A" />
        {/* key forces a re-mount each slide -> animation restarts */}
        <rect
          key={slideIndex}
          className="progress-fill"
          width={barW}
          height={barH}
          rx="4"
          fill="white"
        />
      </g>

      <defs>
        <linearGradient id="paint0_linear" x1="48.7408" y1="34.8012" x2="156.707" y2="205.762" gradientUnits="userSpaceOnUse">
          <stop stopColor={gradient[0]} />
          <stop offset="1" stopColor={gradient[1]} />
        </linearGradient>
      </defs>
    </svg>
  );
}

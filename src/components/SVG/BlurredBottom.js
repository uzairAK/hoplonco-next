//  Sharp top + blurred bottom (layer method)
// svg
// Copy

// In this approach:

// Draw a sharp ellipse normally.

// Draw another blurred ellipse beneath it, but mask so it shows only on the bottom.

// <svg width="100%" height="200" viewBox="0 0 1920 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
//   <defs>
//     <mask id="bottomHalfMask">
//       <!-- White = visible, black = hidden -->
//       <linearGradient id="fadeGradient" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="50%" stop-color="white" stop-opacity="0" />
//         <stop offset="100%" stop-color="white" stop-opacity="1" />
//       </linearGradient>
//       <rect width="100%" height="100%" fill="url(#fadeGradient)" />
//     </mask>
//   </defs>

//   <!-- Sharp ellipse on top -->
//   <ellipse cx="960" cy="200" rx="1000" ry="200" fill="orange" />

//   <!-- Blurred ellipse only at bottom -->
//   <ellipse
//     cx="960"
//     cy="200"
//     rx="1000"
//     ry="200"
//     fill="orange"
//     filter="url(#blur)"
//     mask="url(#bottomHalfMask)"
//   />
// </svg>

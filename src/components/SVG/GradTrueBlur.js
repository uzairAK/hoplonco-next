// Soft blur on bottom using filter
// If you want a true blur, you can use an SVG filter:

// svg
// Copy

// But this blurs all edges, so to keep the top sharp, you’d need to combine a sharp ellipse with a blurred copy underneath, and mask the blur so it only shows at the bottom.

{/* <svg width="100%" height="200" viewBox="0 0 1920 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
  <defs>
    <filter id="softBottom" x="-20%" y="-20%" width="140%" height="140%">
      <!-- Blur everything -->
      <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
      <!-- Keep original sharp ellipse on top -->
      <feBlend in="SourceGraphic" in2="blur" mode="normal" />
    </filter>
  </defs>

  <!-- Ellipse with blur filter -->
  <ellipse
    cx="960"
    cy="200"
    rx="1000"
    ry="200"
    fill="orange"
    filter="url(#softBottom)"
  />
</svg>
 */}

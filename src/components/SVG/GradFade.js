// SVG with a vertical gradient fade
// Here the ellipse’s opacity fades toward the bottom:

// What happens here:

// The mask makes the top opaque and the bottom gradually transparent.

// The top stays sharp because the gradient’s first stop is 100% opaque right at the top edge.

// The background (black in this example) shows through the fade.


{/* <svg width="100%" height="200" viewBox="0 0 1920 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
  <defs>
    <!-- Gradient mask: top fully opaque, bottom transparent -->
    <linearGradient id="fadeMask" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="white" stop-opacity="1" />
      <stop offset="100%" stop-color="white" stop-opacity="0" />
    </linearGradient>
    <mask id="bottomFade">
      <!-- Ellipse filled with mask gradient -->
      <ellipse cx="960" cy="200" rx="1000" ry="200" fill="url(#fadeMask)" />
    </mask>
  </defs>

  <!-- Background color to see fade effect -->
  <rect width="100%" height="100%" fill="#000" />

  <!-- Ellipse with fade -->
  <ellipse
    cx="960"
    cy="200"
    rx="1000"
    ry="200"
    fill="orange"
    mask="url(#bottomFade)"
  />
</svg> */}


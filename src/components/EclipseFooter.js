import React from 'react';

const EclipseFooter = ({ height = 200, gradientStart = '#FFB347', gradientEnd = '#FFCC33' }) => {
  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 1920 ${height}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      style={{ display: 'block', transform: 'rotate(180deg)' }}
    >
      <defs>
        <linearGradient id="eclipseFooterGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={gradientStart} />
          <stop offset="100%" stopColor={gradientEnd} />
        </linearGradient>
      </defs>
      <ellipse
        cx="960"
        cy={height}
        rx="1000"
        ry={height}
        fill="url(#eclipseFooterGradient)"
      />
    </svg>
  );
};

export default EclipseFooter;

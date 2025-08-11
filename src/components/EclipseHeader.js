import React, { useId } from 'react';

const EclipseHeader = ({ height = 200, gradientStart = '#FFB347', gradientEnd = '#FFCC33', maxHeight = 120,          // desktop cap
  minHeight = 80, className = '' }) => {
  const gradId = useId(); // unique per instance, safe for SSR

  return (
    <svg
      width="100%"
      // height scales with viewport width but stays between min and max
      style={{ height: `clamp(${minHeight}px, 1vw, ${maxHeight}px)` }}
      className={`block ${className}`}
      viewBox={`0 0 1920 ${maxHeight}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={gradientStart} />
          <stop offset="100%" stopColor={gradientEnd} />
        </linearGradient>
      </defs>
      <ellipse cx="960" cy={height} rx="1000" ry={height} fill={`url(#${gradId})`} />
    </svg>
  );
};

export default EclipseHeader;

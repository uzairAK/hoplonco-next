import React, { useId } from 'react';

/**
 * Sharp top, smooth/blurred bottom eclipse header.
 *
 * Props:
 * - height: number (px)              -> height of the header area (default 200)
 * - gradientStart / gradientEnd:     -> fill gradient colors (left → right)
 * - mode: 'fade' | 'blur'            -> 'fade' (opacity fade) or 'blur' (soft blur at bottom)
 * - fadeStart: 0..1                  -> where the fade begins vertically (0=top, 1=bottom). Default 0.6
 * - blurStdDev: number               -> blur strength for 'blur' mode (default 10)
 * - style: React.CSSProperties       -> wrapper styles (e.g., background)
 *
 * Tip: Set parent background to match your section (e.g., linear-gradient) for a seamless look.
 */

const EclipseHeaderSmooth = ({
  height = 200,
  gradientStart = '#000',
  gradientEnd = '#fff',
  /** 'horizontal' (left→right), 'vertical' (top→bottom), or custom {x1,y1,x2,y2} */
  colorDirection = 'vertical',
  mode = 'fade',       // 'fade' or 'blur'
  fadeStart = 0.6,     // 0..1 (where bottom fade begins)
  blurStdDev = 10,
  style = {},
}) => {
  const gradId = useId();
  const maskId = useId();
  const maskGradId = useId();
  const blurId = useId();

  const vbW = 1920;
  const fadeStartPct = Math.round(Math.min(Math.max(fadeStart, 0), 1) * 100);

  // Set gradient vector based on direction
  let gx1 = '0%', gy1 = '0%', gx2 = '100%', gy2 = '0%'; // default horizontal
  if (colorDirection === 'vertical') { gx1 = '0%'; gy1 = '0%'; gx2 = '0%'; gy2 = '100%'; }
  else if (typeof colorDirection === 'object') {
    ({ x1: gx1 = '0%', y1: gy1 = '0%', x2: gx2 = '100%', y2: gy2 = '0%' } = colorDirection);
  }

  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${vbW} ${height}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      style={{ display: 'block', ...style }}
      aria-hidden="true"
    >
      <defs>
        {/* Color gradient */}
        <linearGradient id={gradId} x1={gx1} y1={gy1} x2={gx2} y2={gy2}>
          <stop offset="0%" stopColor={gradientStart} />
          <stop offset="100%" stopColor={gradientEnd} />
        </linearGradient>

        {/* Vertical opacity gradient: top opaque → bottom transparent */}
        <linearGradient id={maskGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset={`${fadeStartPct}%`} stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>

        <mask id={maskId}>
          <rect width="100%" height="100%" fill={`url(#${maskGradId})`} />
        </mask>

        <filter id={blurId} x="-20%" y="-20%" width="140%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation={blurStdDev} />
        </filter>
      </defs>

      {mode === 'fade' ? (
        <ellipse
          cx={vbW / 2}
          cy={height}
          rx={1000}
          ry={height}
          fill={`url(#${gradId})`}
          mask={`url(#${maskId})`}
        />
      ) : (
        <>
          <ellipse cx={vbW / 2} cy={height} rx={1000} ry={height} fill={`url(#${gradId})`} />
          <ellipse
            cx={vbW / 2}
            cy={height}
            rx={1000}
            ry={height}
            fill={`url(#${gradId})`}
            filter={`url(#${blurId})`}
            mask={`url(#${maskId})`}
            opacity="0.9"
          />
        </>
      )}
    </svg>
  );
};

export default EclipseHeaderSmooth;

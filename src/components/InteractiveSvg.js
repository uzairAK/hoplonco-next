"use client";
import React, { useMemo, useRef, useState } from "react";

function getSvgPoint(svg, clientX, clientY) {
  const pt = svg.createSVGPoint();
  pt.x = clientX;
  pt.y = clientY;
  const ctm = svg.getScreenCTM();
  return ctm ? pt.matrixTransform(ctm.inverse()) : { x: 0, y: 0 };
}

const dist2 = (a, b) => {
  const dx = a.x - b.x, dy = a.y - b.y;
  return dx * dx + dy * dy;
};

// closest point on segment AB to P, returns {x,y,t,d2}
function closestPointOnSeg(A, B, P) {
  const vx = B.x - A.x, vy = B.y - A.y;
  const wx = P.x - A.x, wy = P.y - A.y;
  const vv = vx * vx + vy * vy || 1e-9; // guard 0-length
  let t = (wx * vx + wy * vy) / vv;
  t = Math.max(0, Math.min(1, t));
  const x = A.x + t * vx;
  const y = A.y + t * vy;
  return { x, y, t, d2: (x - P.x) ** 2 + (y - P.y) ** 2 };
}

export default function InteractiveSvgNearestEdge() {
  const svgRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0, inside: false });

  // EDIT for your artboard
  const viewBox = "0 0 800 600";

  // Replace with your polygon/polyline vertices
  const points = [
    { x: 120, y: 120 },
    { x: 260, y: 90 },
    { x: 420, y: 180 },
    { x: 380, y: 320 },
    { x: 200, y: 300 },
  ];

  // Treat as polygon? If true, last->first is also an edge.
  const closed = true;

  const segments = useMemo(() => {
    const segs = [];
    for (let i = 0; i < points.length - 1; i++) segs.push([points[i], points[i + 1]]);
    if (closed && points.length > 2) segs.push([points.at(-1), points[0]]);
    return segs;
  }, [points, closed]);

  const nearestEdge = useMemo(() => {
    if (!mouse.inside || segments.length === 0) return null;
    let best = { idx: -1, cp: { x: 0, y: 0, t: 0, d2: Infinity } };
    for (let i = 0; i < segments.length; i++) {
      const [A, B] = segments[i];
      const cp = closestPointOnSeg(A, B, mouse);
      if (cp.d2 < best.cp.d2) best = { idx: i, cp };
    }
    return best;
  }, [mouse, segments]);

  const pointsAttr = useMemo(
    () => points.map((p) => `${p.x},${p.y}`).join(" "),
    [points]
  );

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      width="100%"
      height="100%"
      style={{ display: "block", background: "#0b0d12" }}
      onMouseMove={(e) => {
        const { x, y } = getSvgPoint(svgRef.current, e.clientX, e.clientY);
        setMouse({ x, y, inside: true });
      }}
      onMouseLeave={() => setMouse((m) => ({ ...m, inside: false }))}
    >
      {/* Base shape (swap for your <path> if needed) */}
      <polyline
        points={pointsAttr}
        fill={closed ? "rgba(76, 201, 240, 0.08)" : "none"}
        stroke="#4cc9f0"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Highlight the nearest edge */}
      {mouse.inside && nearestEdge && (() => {
        const i = nearestEdge.idx;
        const [A, B] = segments[i];
        return (
          <>
            {/* Thick highlight over the specific segment only */}
            <line
              x1={A.x} y1={A.y} x2={B.x} y2={B.y}
              stroke="#ffd166"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.9}
            />
            {/* Connector from mouse to closest point on that edge */}
            <line
              x1={mouse.x} y1={mouse.y}
              x2={nearestEdge.cp.x} y2={nearestEdge.cp.y}
              stroke="#f72585"
              strokeDasharray="6 6"
            />
            {/* Marker at closest point on edge */}
            <circle
              cx={nearestEdge.cp.x}
              cy={nearestEdge.cp.y}
              r={6}
              fill="#ffd166"
              stroke="#1b263b"
            />
          </>
        );
      })()}

      {/* Mouse follower */}
      {mouse.inside && (
        <circle cx={mouse.x} cy={mouse.y} r={5} fill="none" stroke="#f72585" />
      )}

      {/* Optional: draw the vertices */}
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={4} fill="#90e0ef" stroke="#1b263b" />
      ))}
    </svg>
  );
}

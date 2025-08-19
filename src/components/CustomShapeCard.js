"use client";
import React, { useId, useState } from "react";
import MonoIcon from "./MonoIcon";

const CustomShapeCard = ({ icon, children, title = "", style = {}, contentStyle = {} }) => {
  const [hovered, setHovered] = useState(false);
  const gradId = useId();

  const RADIUS = 50;
  const DURATION = 1000; // ms

  return (
    <div
      style={{
        position: "relative",
        width: 360,
        height: 280,
        // margin: "2rem auto",
        // subtle lift on hover
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        transition: `transform ${DURATION}ms ease`,
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 419 312"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: 0, left: 0, zIndex: 0 }}
      >
        <defs>
          <filter id={gradId}>
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="black" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Both shapes are rendered; we cross-fade via opacity */}
        {/* Custom shape (default) */}
        <path
          d="M365 0C392.614 0 415 22.3858 415 50V264C415 291.614 392.614 314 365 314H54C26.3858 314 4 291.614 4 264V102C4 90.9543 12.9543 82 24 82H70C81.0457 82 90 73.0457 90 62V20C90 8.95431 98.9543 0 110 0H365Z"
          fill="white"
          filter={`url(#${gradId})`}
          style={{
            opacity: hovered ? 0 : 1,
            transition: `opacity ${DURATION}ms ease`,
          }}
        />

        {/* Rounded rect (hover) */}
        <rect
          x="4"
          y="0"
          width="411"
          height="314"
          rx={RADIUS}
          ry={RADIUS}
          fill="white"
          filter={`url(#${gradId})`}
          style={{
            opacity: hovered ? 1 : 0,
            // tiny scale makes the fade feel more organic
            transform: hovered ? "scale(1)" : "scale(0.995)",
            transformOrigin: "center",
            transition: `opacity ${DURATION}ms ease, transform ${DURATION}ms ease`,
          }}
        />
      </svg>

      {/* Icon */}
      <div
        style={{
          position: "relative",
          top: "1rem",
          left: "1rem",
          width: 50,
          height: 50,
          zIndex: 2,
          // smooth color/position
          color: hovered ? "#000" : "#fff",
          transform: hovered ? "translateY(16px) translateX(16px)" : "translateY(0)",
          transition: `color ${DURATION}ms ease, transform ${DURATION}ms ease`,
        }}
      >
        <div className="absolute block h-18 w-18 bg-primary rounded-full top-0"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(-12px)  translateY(-12px)": "translateX(-30px) translateY(-12px)",
          transition: `opacity ${DURATION}ms ease, transform ${DURATION}ms ease`,
        }}
        ></div>
        {/* If MonoIcon supports `color="currentColor"`, let it inherit from the wrapper */}
        <MonoIcon src={icon} color="currentColor" />
      </div>

      {/* Title */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: 250,
          height: 60,
          top: -20,
          left: 90,
          transform: hovered ? "translateX(16px)" : "translateX(0)",
          transition: `transform ${DURATION}ms ease`,
          ...contentStyle,
        }}
      >
        <h3 className="font-bold text-[18px]">{title}</h3>
      </div>

      {/* Body */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "2rem",
          paddingLeft: "4rem",
          top: -20,
          // paddingTop: "2rem",
          transform: hovered ? "translateX(-4px)" : "translateX(0)",
          transition: `transform ${DURATION}ms ease`,
          ...contentStyle,
        }}
      >
        <p>
          At Enum Digital, we confidently deliver the stunning website design & development
          service in a very discounted price. Our Best and Affordable Web Design
        </p>
      </div>
    </div>
  );
};

export default CustomShapeCard;

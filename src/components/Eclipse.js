import * as React from "react"
const Eclipse = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    height={200}
    preserveAspectRatio="none"
    viewBox="0 0 600 200"
    {...props}
  >
    <defs>
      <linearGradient id="a" x1="0%" x2="0%" y1="0%" y2="100%">
        <stop
          offset="0%"
          style={{
            stopColor: "#ffd",
            stopOpacity: 1,
          }}
        />
        <stop
          offset="100%"
          style={{
            stopColor: "#fc3",
            stopOpacity: 1,
          }}
        />
      </linearGradient>
    </defs>
    <ellipse cx={960} cy={200} fill="url(#a)" rx={800} ry={200} />
  </svg>
)
export default Eclipse

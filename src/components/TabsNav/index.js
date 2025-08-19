"use client";

// import { useEffect, useRef, useState } from "react";
// import styles from "./TabsNav.module.css"; // import CSS Module

// const TABS = [
//   "Mobile",
//   "Front End",
//   "Database",
//   "Backend",
//   "CMS",
//   "Infra And Devops",
// ];

// export default function TabsNav() {
//   const [active, setActive] = useState(1);
//   const [indicator, setIndicator] = useState({ left: 0, width: 0 });
//   const wrapRef = useRef(null);
//   const btnRefs = useRef([]);

//   useEffect(() => {
//     const place = () => {
//       const wrap = wrapRef.current;
//       const el = btnRefs.current[active];
//       if (!wrap || !el) return;
//       const wRect = wrap.getBoundingClientRect();
//       const r = el.getBoundingClientRect();
//       setIndicator({
//         left: r.left - wRect.left + 4,
//         width: r.width - 8,
//       });
//     };
//     place();
//     window.addEventListener("resize", place);
//     return () => window.removeEventListener("resize", place);
//   }, [active]);

//   return (
//     <nav className={styles.tabsWrap} ref={wrapRef}>
//       <ul className={styles.tabs}>
//         {TABS.map((label, i) => (
//           <li key={label}>
//             <button
//               ref={(el) => (btnRefs.current[i] = el)}
//               className={`${styles.tab} ${i === active ? styles.isActive : ""}`}
//               onClick={() => setActive(i)}
//             >
//               {label}
//             </button>
//           </li>
//         ))}
//       </ul>

//       <div className={styles.tabsTrack} />
//       <span
//         className={styles.tabsIndicator}
//         style={{ left: indicator.left, width: indicator.width }}
//       />
//     </nav>
//   );
// }

// components/TabsNav.tsx
import { useEffect, useRef, useState } from "react";
import styles from "./TabsNav.module.css";

const CATEGORIES = ["Mobile", "Front End", "Database", "Backend", "CMS", "Infra & DevOps"];

export default function TabsNav({ active, onChange }) {
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const wrapRef = useRef(null);
  const btnRefs = useRef([]);

  useEffect(() => {
    const place = () => {
      const wrap = wrapRef.current;
      const el = btnRefs.current[active];
      if (!wrap || !el) return;
      const wRect = wrap.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      setIndicator({
        left: r.left - wRect.left + 4,
        width: r.width - 8,
      });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <nav className={`${styles.tabsWrap} [-ms-overflow-style:none] [scrollbar-width:none]`} ref={wrapRef}>
      <ul className={styles.tabs}>
        {CATEGORIES.map((label, i) => (
          <li key={label}>
            <button
              ref={(el) => (btnRefs.current[i] = el)}
              className={`${styles.tab} ${i === active ? styles.isActive : ""}`}
              onClick={() => onChange(i)}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.tabsTrack} />
      <span
        className={styles.tabsIndicator}
        style={{ left: indicator.left, width: indicator.width }}
      />
    </nav>
  );
}
// components/Technologies.tsx
import Image from "next/image";
import styles from "./Technologies.module.css";

const TECHS = [
  { name: "Flutter", logo: "/tech/Vector.svg" },
  { name: "Flutter", logo: "/tech/Vector.svg" },
  { name: "Flutter", logo: "/tech/Vector.svg" },
  { name: "Flutter", logo: "/tech/Vector.svg" },
];

export default function Technologies({ scattered = true }) {
  return (
    <section className={styles.wrap} aria-labelledby="tech-title">
      {/* <h2 id="tech-title" className={styles.title}>Technologies</h2> */}

      <ul className={`${styles.grid} ${scattered ? styles.scatter : ""}`}>
        {TECHS.map((t, i) => (
          <li key={i} className={`${styles.card} ${styles.float}`} style={{ ["--i"]: i }}>
            <div className={styles.badge}>
              <Image src={t.logo} alt={t.name} width={88} height={88} className={styles.logo} />
            </div>
            <span className={styles.caption}>{t.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

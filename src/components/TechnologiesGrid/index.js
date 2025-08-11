"use client";
// components/TechnologiesGrid.tsx
import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./TechnologiesGrid.module.css";

// type Tech = { name: string; logo: string };

// type CategoryData = Record<string, Tech[]>;

const DATA_LOCAL = {
  "Mobile": [
    { name: "Flutter", logo: "/tech/flutter" },
    { name: "Android", logo: "/tech/android" },
    { name: "Apple", logo: "/tech/apple" },
    { name: "Kotlin", logo: "/tech/kotlin" },
    { name: "Swift", logo: "/tech/swift" },
    { name: "Objective-C", logo: "/tech/objective-c" }
  ],
  "Front End": [
    { name: "React", logo: "/tech/react" },
    { name: "Ionic", logo: "/tech/ionic" },
    { name: "Next.js", logo: "/tech/nextjs" },
    { name: "Vue", logo: "/tech/vue" },
    { name: "Angular", logo: "/tech/angular" },
    { name: "Svelte", logo: "/tech/svelte" }
  ],
  "Database": [
    { name: "MySQL", logo: "/tech/mysql" },
    { name: "PostgreSQL", logo: "/tech/postgresql" },
    { name: "MongoDB", logo: "/tech/mongodb" },
    { name: "SQLite", logo: "/tech/sqlite" },
    { name: "Redis", logo: "/tech/redis" },
    { name: "Oracle", logo: "/tech/oracle" },
    { name: "Firebase", logo: "/tech/firebase" }
  ],
  "Backend": [
    { name: "Node.js", logo: "/tech/nodejs" },
    { name: "Express.js", logo: "/tech/express" },
    { name: "NestJS", logo: "/tech/nestjs" },
    { name: "Django", logo: "/tech/django" },
    { name: "Spring Boot", logo: "/tech/springboot" },
    { name: "Laravel", logo: "/tech/laravel" },
    { name: "Ruby on Rails", logo: "/tech/rails" },
    { name: "ASP.NET", logo: "/tech/aspnet" }
  ],
  "CMS": [
    { name: "WordPress", logo: "/tech/wordpress" },
    { name: "Drupal", logo: "/tech/drupal" },
    { name: "Joomla", logo: "/tech/joomla" },
    { name: "Ghost", logo: "/tech/ghost" },
    { name: "Strapi", logo: "/tech/strapi" },
    { name: "Contentful", logo: "/tech/contentful" },
    { name: "Sanity", logo: "/tech/sanity" }
  ],
  "Infra & DevOps": [
    { name: "Docker", logo: "/tech/docker" },
    { name: "Kubernetes", logo: "/tech/kubernetes" },
    { name: "AWS", logo: "/tech/aws" },
    { name: "Google Cloud", logo: "/tech/gcp" },
    { name: "Azure", logo: "/tech/azure" },
    { name: "Jenkins", logo: "/tech/jenkins" },
    { name: "GitHub Actions", logo: "/tech/github-actions" },
    { name: "Terraform", logo: "/tech/terraform" },
    { name: "Ansible", logo: "/tech/ansible" }
  ]
};

const DATA = {
  "Mobile": [
    { name: "Flutter", logo: "https://cdn.simpleicons.org/flutter" },
    { name: "Android", logo: "https://cdn.simpleicons.org/android" },
    { name: "Apple", logo: "https://cdn.simpleicons.org/apple" },
    { name: "Kotlin", logo: "https://cdn.simpleicons.org/kotlin" },
    { name: "Swift", logo: "https://cdn.simpleicons.org/swift" },
    // Simple Icons doesn’t ship "Objective-C"; fallback to Devicon:
    // { name: "Objective-C", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/objectivec/objectivec-plain" },
  ],
  "Front End": [
    { name: "React", logo: "https://cdn.simpleicons.org/react" },
    { name: "Ionic", logo: "https://cdn.simpleicons.org/ionic" },
    { name: "Next.js", logo: "https://cdn.simpleicons.org/nextdotjs" },
    { name: "Vue", logo: "https://cdn.simpleicons.org/vuedotjs" },
    { name: "Angular", logo: "https://cdn.simpleicons.org/angular" },
    { name: "Svelte", logo: "https://cdn.simpleicons.org/svelte" },
  ],
  "Database": [
    { name: "MySQL", logo: "https://cdn.simpleicons.org/mysql" },
    { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql" },
    { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb" },
    { name: "SQLite", logo: "https://cdn.simpleicons.org/sqlite" },
    { name: "Redis", logo: "https://cdn.simpleicons.org/redis" },
    { name: "Firebase", logo: "https://cdn.simpleicons.org/firebase" },
  ],
  "Backend": [
    { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs" },
    { name: "Express.js", logo: "https://cdn.simpleicons.org/express" },
    { name: "NestJS", logo: "https://cdn.simpleicons.org/nestjs" },
    { name: "Django", logo: "https://cdn.simpleicons.org/django" },
    { name: "Spring Boot", logo: "https://cdn.simpleicons.org/springboot" },
    { name: "Laravel", logo: "https://cdn.simpleicons.org/laravel" },
    { name: "Ruby on Rails", logo: "https://cdn.simpleicons.org/rubyonrails" },
    // ASP.NET doesn’t have a separate Simple Icons mark; use .NET:
    { name: "ASP.NET", logo: "https://cdn.simpleicons.org/dotnet" },
  ],
  "CMS": [
    { name: "WordPress", logo: "https://cdn.simpleicons.org/wordpress" },
    { name: "Drupal", logo: "https://cdn.simpleicons.org/drupal" },
    { name: "Joomla", logo: "https://cdn.simpleicons.org/joomla" },
    { name: "Ghost", logo: "https://cdn.simpleicons.org/ghost" },
    { name: "Strapi", logo: "https://cdn.simpleicons.org/strapi" },
    { name: "Contentful", logo: "https://cdn.simpleicons.org/contentful" },
    { name: "Sanity", logo: "https://cdn.simpleicons.org/sanity" },
  ],
  "Infra & DevOps": [
    { name: "Docker", logo: "https://cdn.simpleicons.org/docker" },
    { name: "Kubernetes", logo: "https://cdn.simpleicons.org/kubernetes" },
    { name: "Google Cloud", logo: "https://cdn.simpleicons.org/googlecloud" },
    { name: "Jenkins", logo: "https://cdn.simpleicons.org/jenkins" },
    { name: "GitHub Actions", logo: "https://cdn.simpleicons.org/githubactions" },
    { name: "Terraform", logo: "https://cdn.simpleicons.org/terraform" },
    { name: "Ansible", logo: "https://cdn.simpleicons.org/ansible" },
  ],
};

export default function TechnologiesGrid({ category }) {
  const [displayedCategory, setDisplayedCategory] = useState(category);
  const [fadeState, setFadeState] = useState("fade-in");

  useEffect(() => {
    if (category !== displayedCategory) {
      setFadeState("fade-out");
      const t = setTimeout(() => {
        setDisplayedCategory(category);
        setFadeState("fade-in");
      }, 300);
      return () => clearTimeout(t);
    }
  }, [category, displayedCategory]);

  const techs = DATA[displayedCategory] ?? [];

  return (
    <div className={`${styles.gridWrap} ${styles[fadeState]}`}>
      <ul className={`${styles.grid} ${styles.scatter}`}>
        {techs.map((t, i) => (
          <li key={t.name} className={styles.card}>
            <div className={styles.badge}>
              <Image src={t.logo} alt={t.name} width={88} height={88} unoptimized />
            </div>
            <span className={styles.caption}>{t.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

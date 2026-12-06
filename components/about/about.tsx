import { NextComponentType } from "next";
import styles from "./about.module.scss";
import { LineReveal, Reveal } from "../motion/reveal";
import { Button } from "../ui/button";
import { Marquee } from "../ui/marquee";

const capabilities = [
  [
    "01",
    "Product engineering",
    "Scalable applications built around real business needs.",
  ],
  [
    "02",
    "Front-end systems",
    "Fast, accessible interfaces with a refined visual language.",
  ],
  [
    "03",
    "Back-end platforms",
    "Reliable APIs, data models, integrations, and operations.",
  ],
  [
    "04",
    "Smart contracts & Solidity",
    "Secure on-chain logic for minting, wallets, and blockchain products.",
  ],
];

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Supabase",
  "MongoDB",
  "Solidity",
  "Docker",
  "Figma",
];

export const About: NextComponentType = () => {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <div className={styles.kickerRow}>
          <span>Capabilities</span>
          <span>What I do</span>
        </div>

        <div className={styles.intro}>
          <h2>
            <LineReveal
              lines={[
                "Engineering is the craft.",
                <em key="accent">Progress is the goal.</em>,
              ]}
            />
          </h2>
          <Reveal className={styles.introCopy} delay={0.15}>
            <p>
              I partner with ambitious teams to turn complex ideas into digital
              products that feel simple, useful, and built to last.
            </p>
            <Button href="/about" variant="ghost">
              More about me
            </Button>
          </Reveal>
        </div>

        <ul className={styles.capabilities}>
          {capabilities.map(([number, title, description], index) => (
            <li key={number}>
              <Reveal className={styles.capability} delay={index * 0.06}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.stack}>
        <div className={`container ${styles.stackLabel}`}>
          <span>Working with</span>
        </div>
        <Marquee duration={44} className={styles.stackMarquee}>
          {[...stack, ...stack].map((item, index) => (
            <span className={styles.stackItem} key={`${item}-${index}`}>
              {item}
              <i aria-hidden="true">✦</i>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

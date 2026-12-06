import { NextComponentType } from "next";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import styles from "./hero.module.scss";
import { projects } from "../../contants";
import { LineReveal } from "../motion/reveal";
import { ArrowIcon } from "../ui/arrow-icon";
import { Button } from "../ui/button";
import { LocalTime } from "../ui/local-time";
import { Marquee } from "../ui/marquee";

export const Hero: NextComponentType = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduceMotion ? 0 : 90],
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, reduceMotion ? 1 : 0],
  );

  // Pointer-following light. Values are percentages of the section box.
  const pointerX = useMotionValue(72);
  const pointerY = useMotionValue(38);
  const glowX = useSpring(pointerX, { stiffness: 40, damping: 20 });
  const glowY = useSpring(pointerY, { stiffness: 40, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(38rem circle at ${glowX}% ${glowY}%, rgba(176, 43, 255, 0.2), rgba(176, 43, 255, 0) 70%)`;

  return (
    <section
      id="hero"
      className={styles.hero}
      ref={sectionRef}
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set(((event.clientX - bounds.left) / bounds.width) * 100);
        pointerY.set(((event.clientY - bounds.top) / bounds.height) * 100);
      }}
    >
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.aurora} />
        <motion.div className={styles.glow} style={{ background: glow }} />
        <div className={styles.grid} />
      </div>

      <motion.div
        className={`container ${styles.inner}`}
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          className={styles.meta}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <span className={styles.status}>
            <i aria-hidden="true" />
            Available for new projects
          </span>
          <span className={styles.metaMiddle}>Full-stack web developer</span>
          <span>
            Kranj, Slovenia — <LocalTime />
          </span>
        </motion.div>

        <h1 className={styles.title}>
          <LineReveal
            immediate
            delay={0.1}
            lines={[
              "Full-stack developer",
              "building web products",
              <em key="accent">end to end.</em>,
            ]}
          />
        </h1>

        <div className={styles.bottom}>
          <motion.div
            className={styles.intro}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 1 }}
          >
            <p>
              I&apos;m Miha Žnidar. I design and build thoughtful digital
              products that connect strong engineering with clear, refined
              experiences.
            </p>
            <div className={styles.actions}>
              <Button href="/#work">View selected work</Button>
              <Button href="/#contact" variant="ghost">
                Start a project
              </Button>
            </div>
          </motion.div>

          <motion.a
            href="#work"
            className={styles.scroll}
            aria-label="Scroll to selected work"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path
                  id="hero-scroll-circle"
                  d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"
                />
              </defs>
              <text>
                <textPath href="#hero-scroll-circle" textLength="288">
                  Scroll to explore · Selected work ·
                </textPath>
              </text>
            </svg>
            <span>
              <ArrowIcon direction="down" size={20} />
            </span>
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        className={styles.clients}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 1.2 }}
      >
        <div className={`container ${styles.clientsInner}`}>
          <span className={styles.clientsLabel}>Recent work for</span>
          <Marquee duration={36} className={styles.clientsMarquee}>
            {[...projects, ...projects].map((project, index) => (
              <span className={styles.client} key={`${project.id}-${index}`}>
                {project.name}
                <i aria-hidden="true">✦</i>
              </span>
            ))}
          </Marquee>
        </div>
      </motion.div>
    </section>
  );
};

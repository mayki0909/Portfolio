import { NextComponentType } from "next";
import { motion } from "motion/react";
import styles from "./hero.module.scss";
import { metadata } from "../../contants";
import { LineReveal } from "../motion/reveal";
import { Button } from "../ui/button";

export const AboutMe: NextComponentType = () => {
  return (
    <section className={`${styles.hero} ${styles.aboutMe}`}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.aurora} />
        <div className={styles.grid} />
      </div>

      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.meta}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <span>About</span>
          <span className={styles.metaMiddle}>
            Developer · Builder · Problem solver
          </span>
          <span>Miha Žnidar — Kranj, Slovenia</span>
        </motion.div>

        <h1 className={styles.title}>
          <LineReveal
            immediate
            delay={0.1}
            lines={[
              <>
                Code with <em>curiosity.</em>
              </>,
              "Built with care.",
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
              I&apos;m a full-stack developer who enjoys turning complex
              challenges into clear, reliable products—and learning something
              new with every build.
            </p>
            <div className={styles.actions}>
              <Button href={`mailto:${metadata.author.email}`}>
                Let&apos;s work together
              </Button>
              <Button href="/projects" variant="ghost">
                See my work
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

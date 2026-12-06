import { NextComponentType } from "next";
import styles from "./hobbies.module.scss";
import { LineReveal, Reveal } from "../motion/reveal";

const facts = [
  ["Based in", "Kranj, Slovenia"],
  ["Experience", "Web products & platforms"],
  ["Focus", "Full-stack engineering"],
  ["Away from screen", "Mountain biking · Snowboarding"],
];

export const Hobbies: NextComponentType = () => {
  return (
    <section id="hobbies" className={styles.section}>
      <div className="container">
        <div className={styles.kickerRow}>
          <span>A little more personal</span>
          <span>Off screen</span>
        </div>

        <div className={styles.story}>
          <Reveal className={styles.photo}>
            <img
              src="/assets/miha-outdoors.jpg"
              alt="Miha Žnidar in riding gear, standing next to his mountain bike on a forest trail"
              width="868"
              height="1300"
              loading="lazy"
              decoding="async"
            />
            <span>Mountain biking</span>
          </Reveal>

          <div className={styles.copy}>
            <h2>
              <LineReveal
                lines={[
                  "Always moving—",
                  <>
                    on screen and <em>off it.</em>
                  </>,
                ]}
              />
            </h2>
            <Reveal delay={0.1}>
              <p>
                Outside of development, I recharge in nature. Mountain biking,
                snowboarding, camping, and hands-on mechanical work keep me
                curious, focused, and comfortable solving unfamiliar problems.
              </p>
            </Reveal>

            <dl className={styles.facts}>
              {facts.map(([label, value], index) => (
                <Reveal
                  className={styles.fact}
                  delay={index * 0.06}
                  key={label}
                >
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>

        <Reveal className={styles.quote}>
          <span aria-hidden="true">“</span>
          <blockquote>
            The best products come from equal parts curiosity, discipline, and
            care for the people who will use them.
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
};

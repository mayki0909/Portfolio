import { NextComponentType } from "next";
import Link from "next/link";
import styles from "./footer.module.scss";
import { metadata } from "../../contants";
import { LineReveal, Reveal } from "../motion/reveal";
import { ArrowIcon } from "../ui/arrow-icon";
import { Button } from "../ui/button";
import { LocalTime } from "../ui/local-time";

export const Footer: NextComponentType = () => {
  const email = metadata.author.email;

  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.kickerRow}>
          <span>Contact</span>
          <span>Have a project in mind?</span>
        </div>

        <h2 className={styles.title}>
          <LineReveal
            lines={[
              "Let’s make",
              <>
                it <em>real.</em>
              </>,
            ]}
          />
        </h2>

        <Reveal className={styles.cta}>
          <a className={styles.email} href={`mailto:${email}`}>
            <span>{email}</span>
            <ArrowIcon size={28} />
          </a>
          <Button href={`mailto:${email}`} size="lg">
            Start a conversation
          </Button>
        </Reveal>

        <div className={styles.columns}>
          <div>
            <span>Explore</span>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/projects">Work</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
            </ul>
          </div>
          <div>
            <span>Social</span>
            <ul>
              <li>
                <a
                  href={metadata.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <ArrowIcon size={12} />
                </a>
              </li>
              <li>
                <a
                  href={metadata.social.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <ArrowIcon size={12} />
                </a>
              </li>
            </ul>
          </div>
          <div>
            <span>Based in</span>
            <p>
              Kranj, Slovenia
              <br />
              Central European Time
            </p>
          </div>
          <div>
            <span>Local time</span>
            <p className={styles.time}>
              <LocalTime />
            </p>
          </div>
        </div>

        <svg
          className={styles.wordmark}
          viewBox="0 0 1000 152"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="footer-wordmark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.2" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="146"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#footer-wordmark)"
          >
            MIHA ŽNIDAR
          </text>
        </svg>

        <div className={styles.bottomline}>
          <span>
            © {new Date().getFullYear()} {metadata.author.name}
          </span>
          <span className={styles.bottomMiddle}>
            {metadata.author.jobTitle}
          </span>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Back to top <ArrowIcon direction="up" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
};

import { ReactNode } from "react";
import styles from "./marquee.module.scss";

type MarqueeProps = {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
};

/**
 * Seamless horizontal loop. `children` is rendered twice; the second copy is
 * hidden from assistive tech. Make `children` wide enough to fill the viewport.
 */
export const Marquee = ({
  children,
  duration = 40,
  reverse = false,
  className = "",
}: MarqueeProps) => (
  <div className={`${styles.marquee} ${className}`}>
    <div
      className={styles.track}
      style={{
        animationDuration: `${duration}s`,
        animationDirection: reverse ? "reverse" : "normal",
      }}
    >
      <div className={styles.group}>{children}</div>
      <div className={styles.group} aria-hidden="true">
        {children}
      </div>
    </div>
  </div>
);

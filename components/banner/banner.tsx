import { NextComponentType } from "next";
import styles from "./banner.module.scss";
import { ArrowIcon } from "../ui/arrow-icon";
import { Marquee } from "../ui/marquee";

export const Banner: NextComponentType = () => {
  return (
    <a
      className={styles.banner}
      href="#contact"
      aria-label="Start a conversation"
    >
      <Marquee duration={30}>
        {[0, 1, 2].map((item) => (
          <span className={styles.text} key={item}>
            Let&apos;s <em>create</em> something
            <i aria-hidden="true">
              <ArrowIcon size={34} />
            </i>
          </span>
        ))}
      </Marquee>
    </a>
  );
};

import "../styles/global.scss";
import { MotionConfig } from "motion/react";

function MyApp({ Component, pageProps }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <Component {...pageProps} />
    </MotionConfig>
  );
}

export default MyApp;

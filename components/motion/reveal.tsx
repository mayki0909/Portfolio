import { HTMLMotionProps, motion } from "motion/react";
import { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
};

/** Fade-and-rise when the element scrolls into view. */
export const Reveal = ({ children, delay = 0, ...props }: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.9, delay, ease }}
    {...props}
  >
    {children}
  </motion.div>
);

type LineRevealProps = {
  lines: ReactNode[];
  /** Animate on mount instead of on scroll (for above-the-fold headings). */
  immediate?: boolean;
  delay?: number;
};

/**
 * Masked line-by-line rise for headings. Render inside the heading element;
 * each line becomes a block with its own clipping mask.
 */
export const LineReveal = ({
  lines,
  immediate = false,
  delay = 0,
}: LineRevealProps) => (
  <>
    {lines.map((line, index) => (
      // The viewport observer sits on the mask: the moving child starts fully
      // clipped, so it could never report itself as in view.
      <motion.span
        key={index}
        style={{
          display: "block",
          overflow: "hidden",
          // Room for descenders and italic overhang inside the mask.
          padding: "0.06em 0.08em 0.14em 0",
          marginBottom: "-0.2em",
        }}
        initial="hidden"
        {...(immediate
          ? { animate: "visible" }
          : {
              whileInView: "visible",
              viewport: { once: true, amount: 0.5 },
            })}
      >
        <motion.span
          style={{ display: "block", willChange: "transform" }}
          variants={{ hidden: { y: "115%" }, visible: { y: 0 } }}
          transition={{ duration: 1.1, delay: delay + index * 0.09, ease }}
        >
          {line}
        </motion.span>
      </motion.span>
    ))}
  </>
);

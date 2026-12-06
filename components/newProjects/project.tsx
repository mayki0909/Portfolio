import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { IProject } from "../../interfaces";
import styles from "./projects.module.scss";
import { ArrowIcon } from "../ui/arrow-icon";

interface Props {
  project: IProject;
  index: number;
  /** Full-width feature card instead of a half-width one. */
  featured?: boolean;
}

export const Project = ({ project, index, featured = false }: Props) => {
  const number = String(index + 1).padStart(2, "0");
  const year = new Date(project.createdAt).getFullYear();

  // "View case" badge that trails the pointer over the image.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cursorX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const cursorY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  return (
    <motion.article
      className={`${styles.project} ${featured ? styles.featured : ""}`}
      initial={{ opacity: 0, y: 56 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, delay: featured ? 0 : (index % 3) * 0.06 }}
    >
      <Link
        href={`/project/${project.slug}`}
        aria-label={`View ${project.name} case study`}
      >
        <div
          className={styles.media}
          onPointerMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            x.set(event.clientX - bounds.left);
            y.set(event.clientY - bounds.top);
          }}
          onPointerEnter={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            x.jump(event.clientX - bounds.left);
            y.jump(event.clientY - bounds.top);
            cursorX.jump(event.clientX - bounds.left);
            cursorY.jump(event.clientY - bounds.top);
          }}
        >
          <img
            src={`/assets/projects/${project.image}`}
            alt={`${project.name} — ${project.shortDescription}`}
            width="1600"
            height="900"
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
          />
          <span className={styles.year}>{year}</span>
          <span className={styles.corner} aria-hidden="true">
            <ArrowIcon size={18} />
          </span>
          <motion.span
            className={styles.cursor}
            style={{ x: cursorX, y: cursorY }}
            aria-hidden="true"
          >
            <span>
              View case <ArrowIcon size={14} />
            </span>
          </motion.span>
        </div>

        <div className={styles.projectInfo}>
          <span className={styles.number}>{number}</span>
          <div className={styles.projectTitle}>
            <h3>{project.name}</h3>
            <p>{project.shortDescription}</p>
          </div>
          <ul className={styles.tags} aria-label="Technologies">
            {project.technologies.slice(0, 3).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </Link>
    </motion.article>
  );
};

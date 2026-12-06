import Link from "next/link";
import { motion } from "motion/react";
import styles from "./projects.module.scss";
import { IProject } from "../../interfaces";
import { projects } from "../../contants";
import { LineReveal, Reveal } from "../motion/reveal";
import { ArrowIcon } from "../ui/arrow-icon";
import { Button } from "../ui/button";

interface Props {
  project: IProject;
}

export const ProjectDetails = ({ project }: Props) => {
  const year = new Date(project.createdAt).getFullYear();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const number = String(index + 1).padStart(2, "0");
  const total = String(projects.length).padStart(2, "0");

  return (
    <article className={styles.projectDetails}>
      <div className={styles.detailGlow} aria-hidden="true" />

      <div className="container">
        <div className={styles.detailEyebrow}>
          <Link href="/projects">
            <ArrowIcon direction="left" size={14} /> All projects
          </Link>
          <span>
            Case study {number} / {total}
          </span>
        </div>

        <header className={styles.detailHero}>
          <h1>
            <LineReveal immediate delay={0.1} lines={[project.name]} />
          </h1>
          <motion.div
            className={styles.detailLead}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            <p>{project.shortDescription}</p>
            <Button
              href={project.url}
              newTab
              ariaLabel={`Visit ${project.name} (opens in a new tab)`}
            >
              Visit live project
            </Button>
          </motion.div>
        </header>

        <motion.dl
          className={styles.detailMeta}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 1 }}
        >
          <div>
            <dt>Role</dt>
            <dd>{project.roles.join(" · ")}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{year}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.technologies.slice(0, 3).join(" · ")}</dd>
          </div>
        </motion.dl>

        <motion.div
          className={styles.detailMedia}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.45, duration: 1.2 }}
        >
          <img
            src={`/assets/projects/${project.image}`}
            alt={`${project.name} project by Miha Žnidar`}
            width="1600"
            height="900"
          />
        </motion.div>

        <section className={styles.narrative} aria-label="Overview">
          <Reveal className={styles.narrativeAside}>
            <span className={styles.kicker}>Overview</span>
            <div>
              <span className={styles.kicker}>Technology</span>
              <ul className={styles.tags}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className={styles.narrativeBody} delay={0.1}>
            <h2>{project.description}</h2>
            {project.aboutProject && <p>{project.aboutProject}</p>}
          </Reveal>
        </section>

        {project.creativeImage && (
          <Reveal className={styles.secondaryMedia}>
            <img
              src={`/assets/projects/${project.creativeImage}`}
              alt={`${project.name} interface`}
              loading="lazy"
            />
          </Reveal>
        )}

        {nextProject && nextProject.slug !== project.slug && (
          <Reveal className={styles.nextProject}>
            <Link
              href={`/project/${nextProject.slug}`}
              aria-label={`Next project: ${nextProject.name}`}
            >
              <span className={styles.kicker}>Next project</span>
              <span className={styles.nextName}>
                {nextProject.name}
                <i aria-hidden="true">
                  <ArrowIcon size={28} />
                </i>
              </span>
              <span className={styles.nextThumb} aria-hidden="true">
                <img
                  src={`/assets/projects/${nextProject.image}`}
                  alt=""
                  loading="lazy"
                  width="1600"
                  height="900"
                />
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </article>
  );
};

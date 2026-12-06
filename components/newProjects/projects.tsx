import styles from "./projects.module.scss";
import { projects } from "../../contants";
import { Project } from "./project";
import { LineReveal, Reveal } from "../motion/reveal";
import { Button } from "../ui/button";

type ProjectsProps = {
  limit?: number;
  showViewMore?: boolean;
  page?: boolean;
};

const projectYears = projects.map((project) =>
  new Date(project.createdAt).getFullYear(),
);

const yearRange = (years: number[]) => {
  const first = Math.min(...years);
  const last = Math.max(...years);
  return first === last ? `${first}` : `${first}—${last}`;
};

export const Projects = ({
  limit,
  showViewMore = false,
  page = false,
}: ProjectsProps) => {
  const visibleProjects =
    typeof limit === "number" ? projects.slice(0, limit) : projects;
  const visibleYears = projectYears.slice(0, visibleProjects.length);
  const Heading = page ? "h1" : "h2";
  const sectionClassName = page
    ? `${styles.projects} ${styles.projectsPage}`
    : styles.projects;
  const count = String(visibleProjects.length).padStart(2, "0");

  return (
    <section
      id={page ? "projects" : "work"}
      className={sectionClassName}
      aria-label={page ? "All projects" : "Selected work"}
    >
      <div className="container">
        <header className={styles.projectsHeader}>
          <div className={styles.kickerRow}>
            <span className={styles.kicker}>
              {page ? "Project archive" : "Selected work"}
            </span>
            <span className={styles.kicker}>{yearRange(visibleYears)}</span>
          </div>
          <div className={styles.headingRow}>
            <Heading>
              {page ? (
                <LineReveal
                  immediate
                  delay={0.1}
                  lines={[
                    "Selected projects,",
                    <>
                      built with <em>purpose.</em>
                      <sup>{count}</sup>
                    </>,
                  ]}
                />
              ) : (
                <LineReveal
                  lines={[
                    "Building products",
                    <>
                      with <em>purpose.</em>
                      <sup>{count}</sup>
                    </>,
                  ]}
                />
              )}
            </Heading>
            <Reveal delay={0.15}>
              <p>
                {page
                  ? "Explore client work and digital products spanning e-commerce, platforms, and high-performance websites."
                  : "A selection of digital products created from first idea to production—combining product thinking, design, and engineering."}
              </p>
            </Reveal>
          </div>
        </header>

        <div className={styles.projectList}>
          {visibleProjects.map((project, index) => (
            <Project
              key={project.id}
              project={project}
              index={index}
              featured={index % 3 === 0}
            />
          ))}
        </div>

        {showViewMore && visibleProjects.length < projects.length && (
          <Reveal className={styles.viewMore}>
            <p>
              <span>{String(projects.length).padStart(2, "0")}</span> projects in
              the archive
            </p>
            <Button href="/projects" variant="ghost" size="lg">
              View all work
            </Button>
          </Reveal>
        )}
      </div>
    </section>
  );
};

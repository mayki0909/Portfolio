import Link from "next/link";
import { ReactNode } from "react";
import styles from "./button.module.scss";
import { ArrowIcon } from "./arrow-icon";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
  newTab?: boolean;
  ariaLabel?: string;
};

export const Button = ({
  href,
  children,
  variant = "primary",
  size = "md",
  newTab = false,
  ariaLabel,
}: ButtonProps) => {
  const className = `${styles.button} ${styles[variant]} ${styles[size]}`;
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      <span className={styles.icon} aria-hidden="true">
        <span className={styles.iconInner}>
          <ArrowIcon size={16} />
          <ArrowIcon size={16} />
        </span>
      </span>
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link className={className} href={href} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <a
      className={className}
      href={href}
      aria-label={ariaLabel}
      {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {content}
    </a>
  );
};

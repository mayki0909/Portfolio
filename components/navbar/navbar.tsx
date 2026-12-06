import { NextComponentType } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import styles from "./navbar.module.scss";
import { metadata } from "../../contants";
import { ArrowIcon } from "../ui/arrow-icon";

import Logo from "/public/icons/logo.svg";

const links = [
  { href: "/", label: "Home", mobileOnly: true },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export const Navbar: NextComponentType = () => {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      const goingDown = current > lastScroll.current;
      setScrolled(current > 24);
      // Step aside while reading down the page, return on the way up.
      if (Math.abs(current - lastScroll.current) > 6) {
        setHidden(goingDown && current > 480);
        lastScroll.current = current;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeydown);
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      window.removeEventListener("keydown", handleKeydown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const isActive = (href: string) => {
    if (href === "/projects") return pathname.startsWith("/project");
    if (href === "/about") return pathname === "/about";
    if (href === "/") return pathname === "/";
    return false;
  };

  const headerClassName = [
    styles.header,
    scrolled ? styles.scrolled : "",
    hidden && !open ? styles.hidden : "",
    open ? styles.menuOpen : "",
  ].join(" ");

  return (
    <header className={headerClassName}>
      <nav className={`container ${styles.nav}`} aria-label="Main navigation">
        <Link
          className={styles.brand}
          href="/"
          aria-label="Miha Žnidar, home"
          onClick={closeMenu}
        >
          <span className={styles.brandMark}>
            <Logo width={17} height={17} />
          </span>
          <span className={styles.brandName}>Miha Žnidar</span>
        </Link>

        <div className={styles.desktopLinks}>
          {links
            .filter((link) => !link.mobileOnly)
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={isActive(link.href) ? styles.active : ""}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
        </div>

        <div className={styles.actions}>
          <Link className={styles.cta} href="/#contact">
            <i aria-hidden="true" />
            Let&apos;s talk
          </Link>
          <button
            className={styles.menuButton}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${open ? styles.open : ""}`}
      >
        <div className={`container ${styles.mobileMenuInner}`}>
          <span className={styles.menuLabel}>Navigation</span>
          <ul className={styles.mobileLinks}>
            {links.map((link, index) => (
              <li key={link.href} style={{ ["--i" as string]: index }}>
                <Link href={link.href} onClick={closeMenu}>
                  <span>{link.label}</span>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.mobileMeta}>
            <a href={`mailto:${metadata.author.email}`}>
              {metadata.author.email}
            </a>
            <div>
              <a href={metadata.social.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowIcon size={12} />
              </a>
              <a href={metadata.social.github} target="_blank" rel="noreferrer">
                GitHub <ArrowIcon size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

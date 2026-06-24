"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/atoms/logo";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import styles from "./site-header.module.css";

export interface NavLink {
  label: string;
  href: string;
  /** Render as the lime arcade chip. */
  arcade?: boolean;
}

export interface SiteHeaderProps extends React.HTMLAttributes<HTMLElement> {
  links: NavLink[];
  /** Anchor the "Join waitlist" CTA scrolls to. */
  ctaHref?: string;
  ctaLabel?: string;
}

const HOPS: Array<[number, number]> = [
  [2.25, 6.5],
  [10.25, 2.25],
  [18.25, 2.25],
  [26.25, 6.5],
];

/**
 * Fixed floating nav: wordmark, anchor links, the meta "in line" ticket that
 * counts you down to "you're up" as you scroll, a waitlist CTA, and a burger
 * for the mobile menu. The logo's accent square hops through the queue on a
 * loop (paused under reduced motion).
 */
function SiteHeader({
  links,
  ctaHref = "#cta",
  ctaLabel = "Join waitlist ↗",
  className,
  ...props
}: SiteHeaderProps) {
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = React.useState(false);
  const [pos, setPos] = React.useState(7);
  const [tick, setTick] = React.useState(false);
  const headerRef = React.useRef<HTMLElement>(null);

  // Scroll → queue position.
  React.useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 1;
      const next = Math.max(0, 7 - Math.round(p * 7));
      setPos((prev) => {
        if (prev !== next && !reduced) {
          setTick(true);
          window.setTimeout(() => setTick(false), 360);
        }
        return next;
      });
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  // Logo accent hops through queue waypoints.
  React.useEffect(() => {
    if (reduced) return;
    const rect = headerRef.current?.querySelector<SVGRectElement>("svg rect");
    if (!rect) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      const step = i % 6;
      if (step < 4) {
        rect.style.opacity = "1";
        rect.style.fill = "";
        rect.style.transform = `translate(${HOPS[step][0] - HOPS[0][0]}px, ${
          HOPS[step][1] - HOPS[0][1]
        }px)`;
      } else if (step === 4) {
        rect.style.fill = "var(--lime)";
      } else {
        rect.style.opacity = "0";
        window.setTimeout(() => {
          rect.style.transform = "translate(0,0)";
          rect.style.fill = "";
          window.setTimeout(() => {
            rect.style.opacity = "1";
          }, 420);
        }, 260);
      }
    }, 1400);
    return () => window.clearInterval(id);
  }, [reduced]);

  const upNow = pos === 0;

  return (
    <>
      <nav ref={headerRef} className={cn(styles.nav, className)} {...props}>
        <a href="#top" className={styles.logoLink} aria-label="qeep — home">
          <Logo className={styles.logo} />
        </a>

        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(styles.link, link.arcade && styles.arcade)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.right}>
          <div
            className={cn(styles.ticket, upNow && styles.ticketUp)}
            title="Your place in line — keep scrolling"
          >
            <span className={styles.ticketLabel}>In line</span>
            <span className={cn(styles.ticketNum, tick && styles.ticketTick)}>
              <span className={styles.flip}>
                {upNow ? "YOU'RE UP" : `Nº 0${pos}`}
              </span>
            </span>
          </div>

          <a href={ctaHref} className={styles.cta}>
            {ctaLabel}
          </a>

          <button
            type="button"
            className={cn(styles.burger, open && styles.burgerOpen)}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div id="site-menu" className={cn(styles.menu, open && styles.menuOpen)}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}

export { SiteHeader };

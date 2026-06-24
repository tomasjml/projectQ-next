"use client";

import * as React from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Cursor-depth parallax for the hero section.
 *
 * Pure behaviour island — renders nothing. After hydration it queries every
 * [data-depth] element inside the #top section and drives a smooth-lerp
 * `translate` transform based on the cursor's normalised viewport position.
 *
 * Why window-scoped (not hero-scoped)?
 *   The arcade machine's own yaw effect already uses a window listener, so we
 *   match that convention. Viewport-normalised coords mean the depth layers
 *   respond proportionally to where the cursor sits in the whole viewport,
 *   which gives a more natural parallax feel than section-relative coords.
 *
 * Conflict-free composition:
 *   We set `el.style.translate` (the individual CSS transform property, not
 *   `el.style.transform`), so it composes with any `transform`-based keyframe
 *   animations (floatSq, ticketFloat, arcBob) without clobbering them.
 */
export function HeroDepthParallax() {
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    // Only on fine-pointer devices (mouse/trackpad) that don't require reduced motion.
    if (reduced || !window.matchMedia("(pointer:fine)").matches) return;

    // The hero section uses id="top"; query [data-depth] children from it.
    const section = document.getElementById("top");
    if (!section) return;

    type Item = { el: HTMLElement; depth: number };
    const items: Item[] = [
      ...section.querySelectorAll<HTMLElement>("[data-depth]"),
    ].map((el) => ({
      el,
      depth: parseFloat(el.dataset.depth ?? "0"),
    }));

    if (!items.length) return;

    // Normalised target (nx/ny) and smoothed current (cx/cy) positions.
    // Range: -0.5 → +0.5 for each axis.
    let nx = 0,
      ny = 0,
      cx = 0,
      cy = 0,
      raf: number | null = null;

    const step = () => {
      // Exponential lerp — 0.07 matches the reference design's feel.
      cx += (nx - cx) * 0.07;
      cy += (ny - cy) * 0.07;

      for (const { el, depth } of items) {
        // Negate so elements move "into" the cursor (parallax pushback).
        el.style.translate = `${(-cx * depth).toFixed(1)}px ${(-cy * depth).toFixed(1)}px`;
      }

      // Keep animating while there's still visible motion; idle otherwise.
      raf =
        Math.abs(nx - cx) > 0.001 || Math.abs(ny - cy) > 0.001
          ? requestAnimationFrame(step)
          : null;
    };

    const onMove = (e: MouseEvent) => {
      nx = e.clientX / window.innerWidth - 0.5;
      ny = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(step);
    };

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
      // Reset all transforms on cleanup so nothing stays offset.
      for (const { el } of items) el.style.translate = "";
    };
  }, [reduced]);

  // No DOM output — pure side-effect island.
  return null;
}

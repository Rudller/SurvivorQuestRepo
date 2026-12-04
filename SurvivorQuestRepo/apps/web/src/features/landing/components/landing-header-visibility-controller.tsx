"use client";

import { useEffect } from "react";

const HEADER_ID = "landing-top-bar";
const SCROLL_DELTA = 8;

export function LandingHeaderVisibilityController() {
  useEffect(() => {
    const header = document.getElementById(HEADER_ID);
    if (!header) {
      return;
    }

    /* Keep the header pinned until the contact strip above it and the header
       itself have scrolled past. Hiding it earlier (the old fixed 24px) slid
       the menu up while the strip was still on screen, which read as a glitch. */
    const strip = document.querySelector<HTMLElement>("[data-contact-strip]");
    const pinnedUntil = () => (strip?.offsetHeight ?? 0) + header.offsetHeight;

    let lastY = window.scrollY;
    let frameScheduled = false;

    const updateHeaderVisibility = () => {
      const currentY = window.scrollY;

      if (currentY <= pinnedUntil() || currentY < lastY - SCROLL_DELTA) {
        header.style.transform = "translateY(0)";
      } else if (currentY > lastY + SCROLL_DELTA) {
        header.style.transform = "translateY(-100%)";
      }

      lastY = currentY;
      frameScheduled = false;
    };

    const onScroll = () => {
      if (frameScheduled) {
        return;
      }

      frameScheduled = true;
      window.requestAnimationFrame(updateHeaderVisibility);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      header.style.transform = "translateY(0)";
    };
  }, []);

  return null;
}

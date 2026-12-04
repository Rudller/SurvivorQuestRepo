"use client";

import { useId, useState } from "react";

/**
 * One FAQ entry with an animated expand/collapse.
 *
 * This used to be a native `<details>`. A closed `<details>` does not render
 * its content at all, so the browser keeps the panel's last laid-out state
 * while it is hidden: the first open animated, every later one jumped straight
 * to full height, and closing never animated. Here the answer is always in the
 * DOM (and in the server HTML, so search engines still read it) and only the
 * grid row collapses to 0fr; `inert` keeps the hidden text out of tab order and
 * the accessibility tree while closed.
 */
export function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div>
      <h3 className="text-sm font-semibold text-ivory sm:text-base">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
        >
          <span>{question}</span>
          <span
            aria-hidden
            className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center text-lg text-ivory-faint transition-transform duration-300 ${open ? "rotate-45" : ""}`}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="mt-3 text-sm leading-relaxed text-ivory-muted">{answer}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Code2, Layers3, Mail, X } from "lucide-react";
import { useState } from "react";

const actions = [
  { label: "Projects", href: "#work", icon: Layers3 },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "Contact", href: "#contact", icon: Mail },
];

export function GooeyToolbar() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="gooey-toolbar">
      <svg aria-hidden="true" className="gooey-filter">
        <defs>
          <filter id="portfolio-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <div className="gooey-actions">
        <AnimatePresence>
          {open && actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.a
                key={action.label}
                href={action.href}
                aria-label={action.label}
                className="gooey-action"
                initial={{ opacity: 0, y: 12, scale: .55 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: .55 }}
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28, delay: index * .045 }}
                onClick={() => setOpen(false)}
              >
                <Icon size={17} />
              </motion.a>
            );
          })}
        </AnimatePresence>
        <motion.button
          type="button"
          className="gooey-trigger"
          aria-label={open ? "Close quick navigation" : "Open quick navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          whileTap={reduceMotion ? undefined : { scale: .92 }}
          animate={{ rotate: open ? 45 : 0 }}
        >
          {open ? <X size={19} /> : <ArrowDown size={19} />}
        </motion.button>
      </div>
    </div>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CHARS, safeChar } from "@/lib/charset";

const STEP_MS = 55;

type Props = {
  char: string;
  delay?: number;
};

export function Flap({ char, delay = 0 }: Props) {
  const target = safeChar(char);
  const [shown, setShown] = useState(target);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    if (shown === target) return;

    const step = () => {
      setShown((prev) => {
        if (prev === target) return prev;
        const i = CHARS.indexOf(prev);
        const next = CHARS[(i + 1) % CHARS.length];
        return next;
      });
      timer.current = setTimeout(step, STEP_MS);
    };

    timer.current = setTimeout(step, delay + STEP_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [target, shown, delay]);

  return (
    <span className="flap-cell">
      <span className="flap-hinge" />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={shown}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.05, ease: "linear" }}
          className="flap-char"
        >
          {shown === " " ? " " : shown}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

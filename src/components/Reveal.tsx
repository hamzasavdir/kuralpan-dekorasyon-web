"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Kaydırınca hafif belirme (opaklık + 16px yukarı, 0.45 sn, bir kez).
 * `gecikme` saniye: kart listelerinde sırayla belirme için (ör. i * 0.06, en çok ~0.3).
 * prefers-reduced-motion açıksa animasyonsuz düz <div>.
 */
export function Reveal({
  children,
  gecikme = 0,
  className,
}: {
  children: ReactNode;
  gecikme?: number;
  className?: string;
}) {
  const azHareket = useReducedMotion();
  if (azHareket) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.45, delay: gecikme, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

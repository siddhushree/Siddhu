"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  fromLeft?: boolean;
  fromRight?: boolean;
}

export default function FadeIn({
  children,
  delay = 0,
  className = "",
  style = {},
  fromLeft = false,
  fromRight = false,
}: FadeInProps) {
  const xOffset = fromLeft ? -40 : fromRight ? 40 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: fromLeft || fromRight ? 0 : 24, x: xOffset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      viewport={{ once: true, margin: "-80px" }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

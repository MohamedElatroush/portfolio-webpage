"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  title: string;
}

export default function SectionHeader({ label, title }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[var(--fg-muted)] mb-3">
        {label.split("").join(" ")}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--fg)]">{title}</h2>
    </motion.div>
  );
}

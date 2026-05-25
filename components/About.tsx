"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionHeader label="About" title="Who I Am" />

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4 text-[var(--fg-muted)] leading-relaxed text-base"
        >
          <p>
            I&apos;m a Senior Software Engineer with over five years of
            experience designing and shipping production-grade systems. I thrive
            at the intersection of backend architecture and developer
            experience.
          </p>
          <p>
            My background spans distributed systems, API design, and cloud
            infrastructure. I care about writing code that is readable,
            maintainable, and built to last.
          </p>
          <p>
            Outside of work I enjoy open-source, reading about systems design,
            and exploring new tools that make engineering teams faster.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-6"
        >
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[var(--fg-muted)] mb-3">
              Education
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-[var(--fg)]">
                    B.Sc. Computer Engineering
                  </p>
                  <p className="text-sm text-[var(--fg-muted)]">
                    The American University in Cairo
                  </p>
                </div>
                <span className="text-sm text-[var(--fg-muted)]">2021</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[var(--fg-muted)] mb-3">
              Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Distributed Systems",
                "Developer Tooling",
                "Open Source",
                "Cloud Architecture",
                "API Design",
                "Systems Design",
                "Software Architecture",
              ].map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 text-sm bg-[var(--card-bg)] border border-[var(--border)] rounded-full text-[var(--fg-muted)]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

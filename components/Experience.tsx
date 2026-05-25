"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

interface Role {
  company: string;
  title: string;
  period: string;
  bullets: string[];
}

const roles: Role[] = [
  {
    company: "Octo Financial Services",
    title: "Senior Software Engineer",
    period: "Sep 2023 – Present",
    bullets: [
      "Led design and rollout of a microservices migration reducing p99 latency by 40%.",
      "Mentored a team of 4 engineers and drove engineering best practices across the org.",
    ],
  },
  {
    company: "IBM",
    title: "Data Integrations and Engineering Intern ",
    period: "Dec 2021 – Feb 2022",
    bullets: [
      "Planned and built solutions to move data from operational and external environments to the business intelligence, data warehouse, and data lake environments.",
      "Job shadowed in a project with the ACA in Egypt using IBM’s DataStage tools.",
    ],
  },
  {
    company: "Agile Technologies",
    title: "Software Engineering Intern",
    period: "July 2020 – Aug 2020",
    bullets: [
      "Developed a full-stack offline e-commerce web app using OutSystems, enhancing offline functionality for 10+ users.",
      "Studied the complete SDLC framework, completing modules to support project deliverables at Agile Technologies.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[var(--card-bg)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Experience" title="Where I've Worked" />

        <div className="relative border-l-2 border-[var(--border)] pl-8 space-y-12">
          {roles.map((role, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <span className="absolute -left-[2.6rem] top-1 w-4 h-4 rounded-full bg-[var(--accent)] border-4 border-[var(--card-bg)]" />
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h3 className="text-lg font-bold text-[var(--fg)]">
                  {role.title}
                </h3>
                <span className="text-sm text-[var(--fg-muted)]">
                  {role.period}
                </span>
              </div>
              <p className="text-sm font-semibold text-[var(--accent)] mb-3">
                {role.company}
              </p>
              <ul className="space-y-2">
                {role.bullets.map((b, j) => (
                  <li
                    key={j}
                    className="flex gap-2 text-sm text-[var(--fg-muted)] leading-relaxed"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

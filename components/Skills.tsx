"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";

// TODO: replace or extend with your real tech stack
const skills = [
  "TypeScript",
  "Python",
  "Go",
  "Rust",
  "React",
  "Next.js",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "Redis",
  "Kafka",
  "Elasticsearch",
  "AWS",
  "Docker",
  "Kubernetes",
  "Terraform",
  "GitHub Actions",
  "Linux",
  "gRPC",
  "REST",
  "Orchestration",
  "Microservices",
  "Event-Driven Architecture",
];

export default function Skills() {
  const doubled = [...skills, ...skills];
  const [paused, setPaused] = useState(false);

  return (
    <section id="skills" className="py-24 bg-[var(--card-bg)]">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <SectionHeader label="Skills" title="Technologies I Work With" />
      </div>

      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--card-bg)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--card-bg)] to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-4"
          style={{
            width: "max-content",
            animation: "marquee 30s linear infinite",
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          {doubled.map((skill, i) => (
            <span
              key={i}
              className="px-5 py-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-full text-sm font-medium text-[var(--fg-muted)] whitespace-nowrap hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

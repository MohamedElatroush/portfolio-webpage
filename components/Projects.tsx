"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "./icons";
import SectionHeader from "./SectionHeader";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
}

// TODO: replace with your real projects
const projects: Project[] = [
  {
    title: "OC Global Employee Dashboard",
    description:
      "A dashboard webpage that allows OCGlobal's employees to log their daily activities and track their progress.",
    tech: ["Python", "Django REST", "PostgreSQL", "AWS", "ReactJS"],
    github: "https://github.com/MohamedElatroush/dashboard",
    live: "https://ocglobal-railway.com/",
  },
  {
    title: "Chat App",
    description:
      "Open-source CLI tool that automates infrastructure provisioning across multiple cloud providers.",
    tech: ["ReactJs", "TailwindCSS"],
    github: "https://github.com/MohamedElatroush/mh-chat-app",
    live: "",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionHeader label="Projects" title="Things I've Built" />

      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="group bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-bold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                {project.title}
              </h3>
              <div className="flex gap-3 shrink-0 ml-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
                    aria-label="GitHub"
                  >
                    <GitHubIcon size={18} />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
                    aria-label="Live site"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-6 flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs font-medium bg-[var(--bg)] border border-[var(--border)] rounded-md text-[var(--fg-muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

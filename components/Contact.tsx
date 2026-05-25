"use client";

import { motion } from "framer-motion";
import { Mail, FileText } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./icons";
import SectionHeader from "./SectionHeader";

// TODO: replace with your real links
const links = [
  {
    Icon: Mail,
    label: "Email",
    value: "mohatemel@gmail.com",
    href: "mailto:mohatemel@gmail.com",
  },
  {
    Icon: GitHubIcon,
    label: "GitHub",
    value: "github.com/MohamedElatroush",
    href: "https://github.com/MohamedElatroush",
  },
  {
    Icon: LinkedInIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/mohamedelatroush",
    href: "https://www.linkedin.com/in/mohamedelatroush/",
  },
  {
    Icon: FileText,
    label: "Resume",
    value: "Download PDF",
    href: "/mohamed_elatroush_cv.pdf",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionHeader label="Contact" title="Get In Touch" />

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-base text-[var(--fg-muted)] leading-relaxed mb-8">
            I&apos;m currently open to new senior engineering roles. Whether you
            have a question, a project in mind, or just want to connect — my
            inbox is always open.
          </p>
          <a
            href="mailto:mohatemel@gmail.com"
            className="inline-block px-8 py-4 bg-[var(--accent)] text-white font-semibold rounded-xl hover:opacity-90 transition-opacity text-lg"
          >
            Say Hello
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-4"
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-[var(--card-bg)] border border-[var(--border)] rounded-xl hover:border-[var(--accent)] hover:shadow-md transition-all group"
            >
              <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--bg)] text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-colors">
                <l.Icon size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--fg-muted)]">
                  {l.label}
                </p>
                <p className="text-sm font-medium text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                  {l.value}
                </p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-24 pt-8 border-t border-[var(--border)] text-center text-sm text-[var(--fg-muted)]"
      >
        Designed &amp; built by Mohamed Elatroush
      </motion.div>
    </section>
  );
}

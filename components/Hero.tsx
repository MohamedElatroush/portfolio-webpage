"use client";

import { motion, type Variants, type Easing } from "framer-motion";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./icons";

const ease: Easing = "easeOut";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="min-h-screen flex flex-col justify-center px-6 max-w-6xl mx-auto pt-16"
    >
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.p
          variants={item}
          className="text-sm font-semibold tracking-[0.3em] uppercase text-[var(--accent)] mb-4"
        >
          Hello, I&apos;m
        </motion.p>

        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[var(--fg)] leading-none mb-4"
        >
          Mohamed
          <br />
          Elatroush.
        </motion.h1>

        <motion.h2
          variants={item}
          className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[var(--fg-muted)] mb-6"
        >
          Senior Software Engineer
        </motion.h2>

        <motion.p
          variants={item}
          className="max-w-xl text-base md:text-lg text-[var(--fg-muted)] leading-relaxed mb-10"
        >
          I build reliable, scalable software and care deeply about the craft.
          Currently open to new opportunities.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-16">
          <a
            href="#projects"
            className="px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-[var(--border)] text-[var(--fg)] font-semibold rounded-lg hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div variants={item} className="flex items-center gap-5">
          <a
            href="https://github.com/MohamedElatroush"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            aria-label="GitHub"
          >
            <GitHubIcon size={22} />
          </a>
          <a
            href="https://linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={22} />
          </a>
          <a
            href="mailto:mohatemel@gmail.com"
            className="text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            aria-label="Email"
          >
            <Mail size={22} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

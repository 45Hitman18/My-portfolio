"use client";

import type { MotionProps } from "framer-motion";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa6";

type ProjectCardProps = {
  accent: string;
  label: string;
  title: string;
  stack: string[];
  githubUrl: string;
  highlights: string[];
  delay?: number;
  className?: string;
  fullWidth?: boolean;
};

export default function ProjectCard({
  accent,
  label,
  title,
  stack,
  githubUrl,
  highlights,
  delay = 0,
  className = "",
  fullWidth = false,
}: ProjectCardProps) {
  const cardMotion: MotionProps = {
    initial: { y: 40, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.6, ease: "easeOut", delay },
  };

  return (
    <motion.article
      {...cardMotion}
      className={`group rounded-[16px] border bg-bg-card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_var(--project-glow)] ${
        fullWidth ? "md:col-span-2" : ""
      } ${className}`}
      style={{
        borderColor: `${accent}33`,
        ["--project-glow" as string]: `${accent}1a`,
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className="rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em]"
          style={{ color: accent, backgroundColor: `${accent}1a` }}
        >
          {label}
        </span>
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title} GitHub repository`}
          className="text-text-dim transition hover:text-white"
        >
          <FaGithub size={16} />
        </a>
      </div>

      <h3 className="mt-3 text-[22px] font-semibold tracking-tight text-white">
        {title}
      </h3>

      <div className="mt-4 flex flex-wrap gap-2">
        {stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/5 bg-white/5 px-3 py-1 font-mono text-[11px] text-text-dim"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="my-5 h-px bg-white/5" />

      <ul className="space-y-3">
        {highlights.map((highlight) => (
          <li key={highlight} className="text-[14px] leading-[1.6] text-[#9ca3af]">
            <span className="mr-2 text-[rgba(0,245,196,1)]">▸</span>
            {highlight}
          </li>
        ))}
      </ul>

      <a
        href={githubUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex text-[13px] font-medium transition hover:underline"
        style={{ color: accent }}
      >
        View on GitHub →
      </a>
    </motion.article>
  );
}
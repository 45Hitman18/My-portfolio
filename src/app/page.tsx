"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Mail, Trophy, Zap, Brackets, Beaker, Code2, BarChart3, Database, Cloud } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import ProjectCard from "@/components/ProjectCard";

const leftItems = [
  { delay: 0, node: <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-dim sm:text-[13px] sm:tracking-[0.32em]">[ B.Tech · Computer Science &amp; Engineering · AI Specialization ]</p> },
  {
    delay: 0.1,
    node: (
      <h1 className="max-w-4xl text-[52px] font-bold leading-[0.94] tracking-tight text-white sm:text-[72px]">
        <span className="block">Parikshit</span>
        <span
          className="block"
          style={{ textShadow: "0 0 40px rgba(0,245,196,0.4)" }}
        >
          Thakar.
        </span>
      </h1>
    ),
  },
  {
    delay: 0.2,
    node: (
      <div className="font-mono text-[18px] text-accent-cyan sm:text-[22px]">
        <TypeAnimation
          sequence={[
            "AI/ML Engineer_",
            1200,
            "Full-Stack Developer_",
            1200,
            "LLM & RAG Builder_",
            1200,
            "Trading Systems Architect_",
            1200,
          ]}
          speed={50}
          repeat={Infinity}
          cursor={true}
          className="inline-block"
        />
      </div>
    ),
  },
  {
    delay: 0.3,
    node: (
      <p className="max-w-2xl text-[16px] leading-[1.7] text-[#9ca3af]">
        AI-focused CS student building production-grade intelligent systems — from
        real-time market intelligence to medical AI platforms.
      </p>
    ),
  },
  {
    delay: 0.4,
    node: (
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
        <a
          href="#projects"
          className="relative z-10 inline-flex items-center justify-center rounded-md border border-[rgba(0,245,196,0.75)] px-6 py-3 text-sm font-semibold transition duration-200 hover:scale-105 hover:shadow-[0_0_28px_rgba(0,245,196,0.55)]"
          style={{ backgroundColor: "#00f5c4", color: "#02040a" }}
        >
          View Projects →
        </a>
        <a
          href="/Parikshit_Thakar_Resume.docx"
          download
          className="inline-flex items-center justify-center rounded-md border border-accent-cyan bg-transparent px-6 py-3 text-sm font-semibold text-accent-cyan transition duration-200 hover:bg-[rgba(0,245,196,0.1)] hover:scale-105"
        >
          Download Resume
        </a>
      </div>
    ),
  },
];

const stats = [
  { value: "4", label: "AI Projects" },
  { value: "5", label: "Certifications" },
  { value: "2", label: "Hackathons" },
  { value: "7.74", label: "CGPA" },
];

const rightLinks = [
  {
    icon: FaGithub,
    mobileLabel: "GitHub",
    label: "github.com/45Hitman18",
    href: "https://github.com/45Hitman18",
  },
  {
    icon: FaLinkedin,
    mobileLabel: "LinkedIn",
    label: "linkedin.com/in/thakar-parikshit-a5213a345/",
    href: "https://linkedin.com/in/thakar-parikshit-a5213a345/",
  },
  {
    icon: Mail,
    mobileLabel: "Email",
    label: "thakarparikshit3011@gmail.com",
    href: "mailto:thakarparikshit3011@gmail.com",
  },
];

const skillCategories = [
  {
    name: "Languages",
    icon: Brackets,
    iconColor: "#00f5c4",
    skills: ["Python", "C/C++", "SQL", "JavaScript"],
  },
  {
    name: "AI / ML",
    icon: Beaker,
    iconColor: "#7b61ff",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "NLP",
      "Computer Vision",
      "LLMs",
      "RAG",
      "Transformers",
    ],
  },
  {
    name: "Web / Backend",
    icon: Code2,
    iconColor: "#00d4aa",
    skills: [
      "Django",
      "Django REST Framework",
      "Next.js",
      "FastAPI",
      "Bootstrap",
      "HTML",
      "CSS",
      "OpenAPI",
    ],
  },
  {
    name: "Data Science",
    icon: BarChart3,
    iconColor: "#f59e0b",
    skills: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook",
      "Scikit-learn",
    ],
  },
  {
    name: "Databases",
    icon: Database,
    iconColor: "#ff6b9d",
    skills: ["PostgreSQL", "SQLite", "ChromaDB", "MySQL", "MongoDB"],
  },
  {
    name: "Cloud & Tools",
    icon: Cloud,
    iconColor: "#06b6d4",
    skills: ["AWS", "Git/GitHub", "VS Code", "Linux", "Docker"],
  },
];

const featuredFocus = [
  "Large Language Models",
  "RAG Pipelines",
  "Production AI Systems",
];

const projects = [
  {
    accent: "#00f5c4",
    label: "AI Trading Platform",
    title: "TRADEXA",
    stack: ["Next.js", "TypeScript", "Supabase", "Real-Time AI"],
    githubUrl: "https://github.com/45Hitman18/Tradexa",
    highlights: [
      "AI-powered market intelligence platform with live quote ingestion, fallback data providers, and modular dashboards for portfolio tracking, watchlists, and price-alert operations",
      "Enterprise-grade security with Supabase Row-Level Security and user-isolated financial data storage ensuring each user only accesses their own data",
    ],
    fullWidth: true,
  },
  {
    accent: "#7b61ff",
    label: "RAG Chatbot",
    title: "CAMPUSCLARITY",
    stack: ["Python", "Django", "NLP", "RAG", "ChromaDB"],
    githubUrl: "https://github.com/45Hitman18/CampusClarity",
    highlights: [
      "RAG-powered chatbot using ChromaDB vector store delivering verified answers from official college documents and hostel policies",
      "Smart intent-based routing to departments + admin dashboard with full content control and role-based access via Django REST Framework",
    ],
  },
  {
    accent: "#00d4aa",
    label: "Medical AI",
    title: "CURAMIND AI",
    stack: ["Python", "Django", "Google Gemini AI", "TailwindCSS"],
    githubUrl: "https://github.com/45Hitman18/CuraMind",
    highlights: [
      "Tele-radiology platform integrating Google Gemini AI to autonomously analyze MRIs/X-Rays and flag high-priority anomalies for accelerated doctor review",
      "HIPAA-style audit trails with strict role-based dashboards isolating Patients, Radiologists, and Admins with live appointment scheduling",
    ],
  },
  {
    accent: "#f59e0b",
    label: "Security AI",
    title: "CHAKRAVYUH AI",
    stack: ["Python", "Django", "Deep Learning", "Signal Intelligence"],
    githubUrl: "https://github.com/45Hitman18/Chakravyuh-AI",
    highlights: [
      "AI-driven platform detecting telephonic scams via real-time audio pattern recognition and neural-linguistic analysis of voice signatures",
      "Deep-learning anomaly detection with multi-tier RBAC, 2FA (TOTP), and automated incident reporting pipelines via Django REST APIs",
    ],
    fullWidth: true,
  },
];

const certifications = [
  {
    issuer: "S",
    issuerName: "Simplilearn · SkillUp",
    issuerColor: "#7b61ff",
    title: "Machine Learning Using Python",
    url: "https://simpli-web.app.link/e/t709p8F3VXb",
    brandIcon: null,
  },
  {
    issuer: "IBM",
    issuerName: "IBM · Credly",
    issuerColor: "#2f80ed",
    title: "Python for Data Science",
    url: "https://www.credly.com/earner/earned/badge/b2c9e70d-1af9-4e19-b04c-24838ddf2daf",
    brandIcon: null,
  },
  {
    issuer: "IBM",
    issuerName: "IBM SkillsBuild · Credly",
    issuerColor: "#00d4aa",
    title: "AI Fundamentals",
    url: "https://www.credly.com/badges/6c2016dc-5b92-4714-95f8-40eaa9050822/public_url",
    brandIcon: null,
  },
  {
    issuer: "AWS",
    issuerName: "Amazon Web Services · Credly",
    issuerColor: "#f59e0b",
    title: "AWS Academy Cloud Foundations",
    url: "https://www.credly.com/badges/e91478c3-f9f0-4d2c-bcca-352e3dd3300c/public_url",
    brandIcon: null,
  },
  {
    issuer: "M",
    issuerName: "Microsoft & LinkedIn Learning",
    issuerColor: "#00f5c4",
    title: "Career Essentials in Generative AI",
    url: "https://www.linkedin.com/learning/certificates/fcd8e5606ecfc5fbe0da41916c35da4649f0b8e5cf0aaa381a66dbab486dc6db",
    brandIcon: null,
  },
];

const achievements = [
  {
    icon: Trophy,
    iconColor: "#f59e0b",
    title: "Smart India Hackathon 2025",
    subtitle: "Campus Level Selected",
    text: "Developed an AI-powered solution addressing real-world problem statements under competitive evaluation",
  },
  {
    icon: Zap,
    iconColor: "#7b61ff",
    title: "PU Hackathon 3.0",
    subtitle: "Shortlisted 250 of 1300+ teams",
    text: "Led 4-member team, delivered fully functional prototype within a 36-hour final sprint",
  },
];

const contactCards = [
  {
    label: "Email",
    icon: Mail,
    value: "thakarparikshit3011@gmail.com",
    href: "mailto:thakarparikshit3011@gmail.com",
  },
  {
    label: "LinkedIn",
    icon: FaLinkedin,
    value: "thakar-parikshit-a5213a345",
    href: "https://linkedin.com/in/thakar-parikshit-a5213a345",
  },
  {
    label: "GitHub",
    icon: FaGithub,
    value: "45Hitman18",
    href: "https://github.com/45Hitman18",
  },
];

function CertCircle({
  issuer,
  color,
}: {
  issuer: string;
  color: string;
}) {
  return (
    <div
      className="flex h-12 w-12 items-center justify-center rounded-full text-[11px] font-semibold text-white"
      style={{ backgroundColor: color, boxShadow: `0 0 18px ${color}33` }}
    >
      {issuer}
    </div>
  );
}

export default function Home() {
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <main id="about" className="min-h-screen px-4 pt-24 sm:px-10 sm:pt-28 lg:px-16">
      <div className="mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-7xl flex-col items-stretch gap-14 sm:gap-16 lg:flex-row lg:gap-12">
        <motion.section
          className="flex w-full flex-col justify-center gap-6 lg:w-[60%]"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {leftItems.map((item) => (
            <motion.div
              key={item.delay}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: item.delay }}
            >
              {item.node}
            </motion.div>
          ))}

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            className="mt-2 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-stretch sm:gap-4"
          >
            {stats.map((stat, index) => (
              <div key={stat.label} className="flex items-stretch rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
                {index > 0 ? (
                  <div className="mx-5 hidden w-px bg-white/10 sm:block" />
                ) : null}
                <div className="flex min-w-[84px] flex-col justify-center py-1">
                  <span className="text-[20px] font-bold leading-none text-accent-cyan">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-[12px] text-text-dim">{stat.label}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.section>

        <motion.aside
          className="relative flex w-full flex-col items-center justify-center gap-5 lg:w-[40%]"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          <div className="relative flex h-[260px] w-[260px] items-center justify-center sm:h-[320px] sm:w-[320px]">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, #00f5c4, #7b61ff, #00f5c4, transparent, #00f5c4)",
                padding: "4px",
                animation: "spin 4s linear infinite",
                boxShadow: "0 0 40px rgba(0,245,196,0.12)",
              }}
            >
              <div className="h-full w-full rounded-full bg-bg-void" />
            </div>

            <div className="relative h-[240px] w-[240px] overflow-hidden rounded-full border-2 border-[rgba(0,245,196,0.3)] bg-[#0c0c14] sm:h-[300px] sm:w-[300px]">
              {hasPhoto ? (
                <Image
                  src="/profile.jpg"
                  alt="Parikshit Thakar"
                  fill
                  priority
                  sizes="300px"
                  className="object-cover"
                  onError={() => setHasPhoto(false)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#0c0c14]">
                  <span className="font-mono text-5xl text-accent-cyan">PT</span>
                </div>
              )}
            </div>

            <div className="absolute left-1/2 top-[-16px] -translate-x-1/2 rounded-full border border-[rgba(0,245,196,0.3)] bg-[rgba(0,245,196,0.1)] px-2.5 py-1 font-mono text-[10px] text-accent-cyan shadow-[0_0_20px_rgba(0,245,196,0.1)] motion-safe:animate-pulse sm:top-[-20px] sm:px-3 sm:text-[11px]">
              Python
            </div>
            <div className="absolute right-[-14px] top-1/2 -translate-y-1/2 rounded-full border border-[rgba(0,245,196,0.3)] bg-[rgba(0,245,196,0.1)] px-2.5 py-1 font-mono text-[10px] text-accent-cyan shadow-[0_0_20px_rgba(0,245,196,0.1)] motion-safe:animate-pulse sm:right-[-24px] sm:px-3 sm:text-[11px]">
              Next.js
            </div>
            <div className="absolute bottom-[-16px] left-1/2 -translate-x-1/2 rounded-full border border-[rgba(0,245,196,0.3)] bg-[rgba(0,245,196,0.1)] px-2.5 py-1 font-mono text-[10px] text-accent-cyan shadow-[0_0_20px_rgba(0,245,196,0.1)] motion-safe:animate-pulse sm:bottom-[-20px] sm:px-3 sm:text-[11px]">
              LLMs
            </div>
            <div className="absolute left-[-14px] top-1/2 -translate-y-1/2 rounded-full border border-[rgba(0,245,196,0.3)] bg-[rgba(0,245,196,0.1)] px-2.5 py-1 font-mono text-[10px] text-accent-cyan shadow-[0_0_20px_rgba(0,245,196,0.1)] motion-safe:animate-pulse sm:left-[-24px] sm:px-3 sm:text-[11px]">
              AWS
            </div>
          </div>

          <div className="mt-2 flex w-full max-w-md flex-col items-center gap-3 text-sm sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            {rightLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex w-full max-w-[320px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-text-dim transition hover:border-accent-cyan/30 hover:text-accent-cyan sm:w-auto sm:max-w-none sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0"
                >
                  <Icon size={16} />
                  <span className="font-mono text-[12px] uppercase tracking-[0.08em] sm:hidden">
                    {link.mobileLabel}
                  </span>
                  <span className="hidden sm:inline">{link.label}</span>
                </a>
              );
            })}
          </div>
        </motion.aside>
      </div>

      <section id="skills" className="mx-auto mt-28 w-full max-w-7xl pb-20 sm:mt-32">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="font-mono text-[12px] uppercase tracking-[0.28em] text-accent-cyan">
            02 / TECHNICAL ARSENAL
          </p>
          <h2 className="mt-4 border-l-[3px] border-accent-cyan pl-4 text-[34px] font-semibold leading-none tracking-tight text-white sm:text-[48px]">
            Technical Arsenal
          </h2>
          <p className="mt-4 text-[16px] text-text-dim">Tools and technologies I build with</p>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
            <motion.article
              key={category.name}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              className="group rounded-[12px] border border-[rgba(0,245,196,0.1)] bg-bg-card p-5 transition duration-300 hover:border-[rgba(0,245,196,0.3)] hover:shadow-[0_8px_30px_rgba(0,245,196,0.08)] hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <div 
                  className="flex h-10 w-10 items-center justify-center rounded-lg transition duration-300 group-hover:scale-110"
                  style={{ 
                    backgroundColor: `${category.iconColor}1a`,
                    color: category.iconColor
                  }}
                >
                  <Icon size={20} />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-cyan flex-1">
                  {category.name}
                </p>
              </div>
              <div className="my-3 h-px bg-[rgba(255,255,255,0.05)]" />
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-3 py-1.5 text-[12px] text-[#e5e7eb] transition duration-200 hover:border-[rgba(255,255,255,0.3)] hover:shadow-[0_0_12px_rgba(255,255,255,0.05)]"
                    style={{
                      borderColor: `${category.iconColor}40`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = category.iconColor;
                      e.currentTarget.style.backgroundColor = `${category.iconColor}15`;
                      e.currentTarget.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = `${category.iconColor}40`;
                      e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.04)";
                      e.currentTarget.style.color = "#e5e7eb";
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-10 w-full"
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            {featuredFocus.map((item) => (
              <div
                key={item}
                className="relative rounded-full bg-bg-dark px-6 py-3 text-[14px] text-white"
              >
                <div
                  className="pointer-events-none absolute inset-0 rounded-full p-[1px]"
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(0,245,196,0.95), rgba(123,97,255,0.95), rgba(0,245,196,0.95), rgba(0,245,196,0.05))",
                    animation: "spin 5s linear infinite",
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />
                <span className="relative z-10">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="projects" className="mx-auto w-full max-w-7xl pb-24 sm:pb-28">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="font-mono text-[12px] uppercase tracking-[0.28em] text-accent-cyan">
            03 / PROJECTS
          </p>
          <h2 className="mt-4 text-[34px] font-semibold leading-none tracking-tight text-white sm:text-[48px]">
            Built with Intelligence
          </h2>
          <p className="mt-4 text-[16px] text-text-dim">
            Production-grade AI systems across healthcare, finance, education &amp; security
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              accent={project.accent}
              label={project.label}
              title={project.title}
              stack={project.stack}
              githubUrl={project.githubUrl}
              highlights={project.highlights}
              fullWidth={project.fullWidth}
              delay={index * 0.15}
            />
          ))}
        </div>
      </section>

      <section id="certifications" className="mx-auto w-full max-w-7xl pb-24 sm:pb-28">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="font-mono text-[12px] uppercase tracking-[0.28em] text-accent-cyan">
            04 / CERTIFICATIONS
          </p>
          <h2 className="mt-4 text-[34px] font-semibold leading-none tracking-tight text-white sm:text-[48px]">
            Verified Credentials
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {certifications.map((cert, index) => {
            return (
            <motion.a
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              key={cert.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
              className={`group rounded-[12px] border border-[rgba(0,245,196,0.1)] bg-bg-card p-4 sm:p-6 transition duration-300 hover:border-[rgba(0,245,196,0.3)] hover:shadow-[0_8px_30px_rgba(0,245,196,0.08)] hover:-translate-y-1 cursor-pointer ${
                index === certifications.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-6">
                <div className="flex items-start gap-3 sm:gap-4 flex-1">
                  <CertCircle issuer={cert.issuer} color={cert.issuerColor} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] sm:text-[16px] font-bold text-white transition group-hover:text-accent-cyan">{cert.title}</h3>
                    <p className="mt-1 sm:mt-2 text-[12px] sm:text-[13px] text-text-dim">{cert.issuerName}</p>
                  </div>
                </div>
                <span className="shrink-0 flex items-center justify-center h-8 w-8 sm:h-10 sm:w-10 rounded-lg border border-[rgba(0,245,196,0.2)] text-accent-cyan transition group-hover:border-accent-cyan group-hover:bg-[rgba(0,245,196,0.1)]">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </motion.a>
            );
          })}
        </div>
      </section>

      <section id="achievements" className="mx-auto w-full max-w-7xl pb-24 sm:pb-28">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="font-mono text-[12px] uppercase tracking-[0.28em] text-accent-cyan">
            05 / ACHIEVEMENTS
          </p>
          <h2 className="mt-4 text-[34px] font-semibold leading-none tracking-tight text-white sm:text-[48px]">
            Achievements
          </h2>
        </motion.div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <motion.article
                key={achievement.title}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
                className="rounded-[12px] border border-[rgba(0,245,196,0.1)] bg-bg-card p-6"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${achievement.iconColor}1a`, color: achievement.iconColor }}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-white">{achievement.title}</h3>
                    <p className="mt-1 text-[13px] text-text-dim">{achievement.subtitle}</p>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#9ca3af]">{achievement.text}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-7xl pb-16 sm:pb-20">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="text-[36px] font-semibold leading-tight tracking-tight text-white sm:text-[56px]">
            Let&apos;s Build Something
            <span className="block text-accent-cyan drop-shadow-[0_0_24px_rgba(0,245,196,0.45)]">
              Intelligent.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-[16px] text-text-dim">
            Open to internships, AI collaborations, and full-stack projects. Based in Ahmedabad, India.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {contactCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
                className="group rounded-[12px] border border-[rgba(0,245,196,0.1)] bg-bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-[rgba(0,245,196,0.35)] hover:shadow-[0_8px_30px_rgba(0,245,196,0.08)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/8 bg-white/5 text-text-dim transition group-hover:text-accent-cyan">
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] text-text-dim">{card.label}</p>
                    <p className="mt-1 break-all text-[15px] font-semibold text-white sm:break-normal">{card.value}</p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        <footer className="mt-10 border-t border-[rgba(0,245,196,0.1)] pt-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="font-mono text-[12px] text-text-dim">
              Built by Parikshit Thakar · 2025
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {['English', 'Hindi', 'Gujarati'].map((language) => (
                <span
                  key={language}
                  className="rounded-full border border-white/8 bg-white/5 px-3 py-1 font-mono text-[11px] text-text-dim"
                >
                  {language}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 font-mono text-[12px] text-text-dim">
              <span className="h-2 w-2 rounded-full bg-[#4ade80] shadow-[0_0_12px_rgba(74,222,128,0.85)] motion-safe:animate-pulse" />
              Ahmedabad, India
            </div>
          </div>
        </footer>
      </section>
    </main>
  );
}

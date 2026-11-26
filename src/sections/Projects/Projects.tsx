
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Activity,
  Keyboard,
  RadioTower,
  PenTool,
  Layers3,
  Sparkles,
  Code2,
  HeartPulse,
  Network,
  WandSparkles,
  ExternalLink,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  icon: LucideIcon;
  visualIcon: LucideIcon;
  visualTitle: string;
  visualSubtitle: string;
  accent: "orange" | "yellow" | "blue" | "purple";
  githubUrl: string;
  liveUrl: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "CardioVision 3D",
    category: "AI / MACHINE LEARNING",
    description:
      "An intelligent cardiovascular risk prediction platform combining machine learning, explainable AI and interactive 3D visualization to make complex health insights easier to understand.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "SHAP",
    ],
    icon: Activity,
    visualIcon: HeartPulse,
    visualTitle: "INTELLIGENT HEALTH ANALYTICS",
    visualSubtitle: "Machine Learning · Explainable AI · 3D",
    accent: "orange",
    githubUrl:
      "https://github.com/deepali-kumari-iitp/CardioVision3D",
    liveUrl: "",
  },

  {
    number: "02",
    title: "TYPEUP",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A typing-learning platform designed for beginners, featuring structured lessons, typing speed tracking and a guided 30-day learning journey.",
    technologies: [
      "React",
      "Python",
      "PostgreSQL",
      "CSS",
    ],
    icon: Keyboard,
    visualIcon: Keyboard,
    visualTitle: "MASTER YOUR KEYBOARD",
    visualSubtitle: "Learn · Practice · Improve",
    accent: "yellow",
    githubUrl:
      "https://github.com/deepali-kumari-iitp/TYPEUP",
    liveUrl: "",
  },

  {
    number: "03",
    title: "AEGIS",
    category: "OFFLINE-FIRST P2P COMMUNICATION",
    description:
      "An offline-first emergency communication platform that enables nearby devices to communicate without internet connectivity using peer-to-peer mesh networking, WebRTC and secure local communication.",
    technologies: [
      "Dart",
      "Python",
      "Swift",
      "WebRTC",
      "Cryptography",
    ],
    icon: RadioTower,
    visualIcon: Network,
    visualTitle: "OFFLINE-FIRST COMMUNICATION",
    visualSubtitle: "P2P Mesh · WebRTC · Secure Networking",
    accent: "blue",
    githubUrl:
      "https://github.com/deepali-kumari-iitp/AEGIS",
    liveUrl: "",
  },

  {
    number: "04",
    title: "Likhora",
    category: "AI / COMPUTER VISION",
    description:
      "An air-writing application exploring hand gesture recognition to transform natural writing movements into digital notes.",
    technologies: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "FastAPI",
    ],
    icon: PenTool,
    visualIcon: WandSparkles,
    visualTitle: "WRITE WITHOUT TOUCH",
    visualSubtitle: "Hand Tracking · Air Writing · AI",
    accent: "purple",
    githubUrl: "",
    liveUrl: "",
  },
];

const githubProfile =
  "https://github.com/deepali-kumari-iitp";

const accents = {
  orange: {
    text: "text-[#E58A43]",
    border: "border-[#D98242]/30",
    glow: "bg-[#D98242]/15",
    background: "from-[#291A13] to-[#110D0B]",
  },

  yellow: {
    text: "text-[#E9B45A]",
    border: "border-[#E9B45A]/30",
    glow: "bg-[#E9B45A]/10",
    background: "from-[#292014] to-[#110D0B]",
  },

  blue: {
    text: "text-[#79A9E8]",
    border: "border-[#79A9E8]/30",
    glow: "bg-[#79A9E8]/10",
    background: "from-[#172333] to-[#100E0C]",
  },

  purple: {
    text: "text-[#B89AE8]",
    border: "border-[#B89AE8]/30",
    glow: "bg-[#B89AE8]/10",
    background: "from-[#241A30] to-[#110D0B]",
  },
};

function ProjectArtwork({
  project,
}: {
  project: Project;
}) {
  const VisualIcon = project.visualIcon;
  const colors = accents[project.accent];

  return (
    <div className="project-artwork relative flex min-h-[205px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0B0A09]">

      {/* Ambient Glow */}
      <div
        className={`absolute h-40 w-40 rounded-full blur-[80px] ${colors.glow}`}
      />

      {/* Animated Rings */}
      <div className="project-ring absolute h-36 w-36 rounded-full border border-white/[0.07]" />

      <div className="project-ring project-ring-two absolute h-28 w-28 rounded-full border border-white/[0.09]" />

      <div className="project-ring project-ring-three absolute h-20 w-20 rounded-full border border-white/[0.10]" />

      {/* Decoration */}
      <Code2
        size={16}
        className={`absolute left-4 top-4 ${colors.text} opacity-60`}
      />

      <span className="absolute right-4 top-4 font-mono text-[10px] tracking-widest text-[#77706A]">
        PROJECT / {project.number}
      </span>

      {/* Center Icon */}
      <motion.div
        whileHover={{
          scale: 1.08,
          rotate: 5,
        }}
        transition={{ duration: 0.35 }}
        className={`relative z-10 flex h-[76px] w-[76px] items-center justify-center rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.background} shadow-[0_0_35px_rgba(0,0,0,0.4)]`}
      >
        <VisualIcon
          size={37}
          strokeWidth={1.5}
          className={colors.text}
        />
      </motion.div>

      {/* Artwork Text */}
      <div className="absolute bottom-5 left-3 right-3 z-10 text-center">
        <p
          className={`text-[9px] font-bold tracking-[0.17em] sm:text-[10px] ${colors.text}`}
        >
          {project.visualTitle}
        </p>

        <p className="mt-2 text-[10px] text-[#C0B6AE]">
          {project.visualSubtitle}
        </p>
      </div>

      <Sparkles
        size={14}
        className={`absolute bottom-4 right-4 ${colors.text} opacity-60`}
      />
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] bg-[#090909] px-6 py-24 sm:py-28 lg:px-12"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-[#B85C27]/[0.07] blur-[150px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#B85C27]/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#D98242]">
              <span className="h-px w-8 bg-[#D98242]" />
              04 / SELECTED WORK
            </p>

            <h2 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-[#F5F0EA] sm:text-5xl lg:text-6xl">
              Ideas turned into
              <br />
              <span className="text-[#E58A43]">
                meaningful projects.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-[#B4AAA2] sm:text-base">
              Exploring ideas, solving problems and building
              digital experiences through software engineering,
              full-stack development and artificial intelligence.
            </p>
          </div>

          {/* GitHub Profile */}
          <motion.a
            href={githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-[#F3EDE6] transition-all duration-300 hover:border-[#D98242]/50 hover:bg-[#B85C27]/10 hover:text-[#E58A43]"
          >
            <FaGithub size={19} />
            Explore GitHub

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </motion.a>
        </motion.div>

        {/* Project Cards */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">

          {projects.map((project, index) => {
            const Icon = project.icon;
            const colors = accents[project.accent];

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.12,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.10,
                  ease: "easeOut",
                }}
                whileHover={{ y: -6 }}
                className="project-card group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#100E0C] p-6 transition-all duration-500 hover:border-[#D98242]/40 sm:p-8"
              >

                {/* Hover Glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#B85C27]/[0.08] blur-[100px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Project Header */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs tracking-wider text-[#A69A90]">
                    PROJECT / {project.number}
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full border border-[#B85C27]/30 bg-[#B85C27]/[0.09] px-3 py-2 text-[10px] font-semibold text-[#E58A43]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E58A43]" />
                    In Development
                  </span>
                </div>

                {/* Project Icon */}
                <motion.div
                  whileHover={{
                    scale: 1.08,
                    rotate: -5,
                  }}
                  className={`relative z-10 mt-8 flex h-14 w-14 items-center justify-center rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.background} transition-shadow duration-300 group-hover:shadow-[0_0_25px_rgba(185,92,39,0.12)]`}
                >
                  <Icon
                    size={27}
                    strokeWidth={1.6}
                    className={colors.text}
                  />
                </motion.div>

                {/* Category */}
                <p className="relative z-10 mt-7 text-[10px] font-bold tracking-[0.2em] text-[#E58A43]">
                  {project.category}
                </p>

                {/* Title */}
                <div className="relative z-10 mt-3 flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold tracking-tight text-[#F5F0EA] transition-colors duration-300 group-hover:text-[#E9A16B] sm:text-3xl">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={21}
                    className="shrink-0 text-[#AAA099] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#E58A43]"
                  />
                </div>

                {/* Description */}
                <p className="relative z-10 mt-4 min-h-[84px] text-sm leading-7 text-[#B4AAA2]">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="relative z-10 mt-5 flex flex-wrap gap-2 border-t border-white/[0.09] pt-5">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/[0.10] bg-white/[0.035] px-3 py-2 text-[11px] font-medium text-[#E0D7D0] transition-all duration-300 hover:border-[#D98242]/40 hover:bg-[#B85C27]/10"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Artwork */}
                <div className="relative z-10 mt-6">
                  <ProjectArtwork project={project} />
                </div>

                {/* Repository & Live Links */}
                <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.09] pt-5">

                  {project.githubUrl && (
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-[#F3EDE6] transition-all duration-300 hover:border-[#D98242]/50 hover:bg-[#B85C27]/10 hover:text-[#E58A43]"
                      aria-label={`View ${project.title} GitHub repository`}
                    >
                      <FaGithub size={16} />
                      View GitHub
                      <ArrowUpRight size={14} />
                    </motion.a>
                  )}

                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#B85C27] px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#D98242]"
                      aria-label={`Open ${project.title} live demo`}
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </motion.a>
                  )}

                  {!project.githubUrl && !project.liveUrl && (
                    <span className="text-xs text-[#77706A]">
                      Repository link coming soon
                    </span>
                  )}

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex flex-col justify-between gap-5 border-t border-white/[0.09] pt-8 sm:flex-row sm:items-center"
        >
          <p className="text-sm leading-6 text-[#A49A92]">
            More experiments, ideas and projects are in progress.
          </p>

          <div className="flex items-center gap-3 text-sm font-semibold text-[#E58A43]">
            <Layers3 size={18} />
            Always building. Always learning.
          </div>
        </motion.div>

      </div>
    </section>
  );
}

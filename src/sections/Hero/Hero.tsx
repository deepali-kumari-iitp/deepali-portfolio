
import { motion } from "motion/react";

import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUpRight,
  Mail,
  Code2,
  Database,
  Cpu,
  Layers,
  Terminal,
  Globe,
  Braces,
  BrainCircuit,
} from "lucide-react";

import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";

// Social profiles
const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/deepali-kumari-iitp",
    icon: SiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/deepali-kumari-545a23314/",
    icon: FaLinkedinIn,
  },
  {
    label: "Email",
    href: "mailto:deepalixyz01@gmail.com",
    icon: Mail,
  },
];

// Floating technology icons
const techIcons = [
  { icon: Code2, label: "Development", side: "left" },
  { icon: Database, label: "Database", side: "left" },
  { icon: Cpu, label: "AI & ML", side: "left" },
  { icon: BrainCircuit, label: "Machine Learning", side: "left" },
  { icon: Layers, label: "Frontend", side: "right" },
  { icon: Terminal, label: "Backend", side: "right" },
  { icon: Globe, label: "Web Development", side: "right" },
  { icon: Braces, label: "Programming", side: "right" },
];

// Technology stack
const techStack = [
  "React.js",
  "TypeScript",
  "JavaScript",
  "Python",
  "Node.js",
  "PostgreSQL",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080909] px-6 pb-24 pt-32"
    >
      {/* Background effects */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[20%] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#B85C27]/[0.09] blur-[160px]" />

        <div className="absolute bottom-0 left-1/2 h-[350px] w-[800px] -translate-x-1/2 rounded-full bg-[#D98242]/[0.04] blur-[130px]" />

        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:38px_38px] opacity-30" />
      </div>

      {/* Floating technology icons */}

      {techIcons.map((item, index) => {
        const Icon = item.icon;
        const isLeft = item.side === "left";

        return (
          <motion.div
            key={item.label}
            initial={{
              opacity: 0,
              x: isLeft ? -30 : 30,
            }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.3 + index * 0.12,
              duration: 0.7,
            }}
            className={`absolute ${
              isLeft
                ? "left-[3%] lg:left-[6%]"
                : "right-[3%] lg:right-[6%]"
            } hidden sm:flex`}
            style={{
              top: `${22 + (index % 4) * 15}%`,
            }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3 + index * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              title={item.label}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111312]/80 text-[#B85C27] shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#D98242]/50 hover:bg-[#B85C27]/10 hover:text-[#E99A5D] lg:h-14 lg:w-14"
            >
              <Icon size={23} strokeWidth={1.6} />
            </motion.div>
          </motion.div>
        );
      })}

      {/* Main content */}

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">

        {/* Introduction badge */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-5 py-3 backdrop-blur-xl"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D98242] opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D98242]" />
          </span>

          <span className="text-xs font-medium tracking-wide text-[#C2B9B1] sm:text-sm">
            Computer Science Undergraduate · IIT Patna
          </span>
        </motion.div>

        {/* Specialization */}

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 text-base font-semibold text-[#D98242] sm:text-xl"
        >
          Software Engineering & Full-Stack Development
        </motion.p>

        {/* Main heading */}

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="text-5xl font-semibold leading-tight tracking-tight text-[#F3EDE6] sm:text-7xl lg:text-8xl"
        >
          Hi, I'm{" "}
          <span className="hero-signature bg-gradient-to-r from-[#F3D0B5] via-[#E99A5D] to-[#B85C27] bg-clip-text text-transparent">
            Deepali Kumari
          </span>
          .
        </motion.h1>

        {/* Supporting heading */}

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-5 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-[#A7A7A2] sm:text-5xl lg:text-6xl"
        >
          I build{" "}
          <span className="text-[#D98242]">
            digital experiences
          </span>{" "}
          that matter.
        </motion.h2>

        {/* Description */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-8 max-w-3xl text-sm leading-8 text-[#999D9A] sm:text-lg"
        >
          I'm a Computer Science & Data Analytics undergraduate at
          IIT Patna, passionate about software engineering,
          full-stack development and building scalable applications.
          I love turning complex ideas into meaningful products
          through code.
        </motion.p>

        {/* Tech stack */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs text-[#B9B3AC] backdrop-blur-md transition-all duration-300 hover:border-[#D98242]/40 hover:bg-[#B85C27]/10 hover:text-[#E99A5D]"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Focus areas */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-[#858985] sm:text-sm"
        >
          <span className="font-bold tracking-[0.2em] text-[#D98242]">
            FOCUS
          </span>

          <span className="h-1 w-1 rounded-full bg-[#D98242]" />
          <span>Building Projects</span>

          <span className="h-1 w-1 rounded-full bg-[#D98242]" />
          <span>Open Source</span>

          <span className="h-1 w-1 rounded-full bg-[#D98242]" />
          <span>Problem Solving</span>
        </motion.div>

        {/* Action buttons */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 rounded-xl bg-[#B85C27] px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(184,92,39,0.2)] transition-all hover:bg-[#D98242]"
          >
            See Projects

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </motion.a>

          <motion.a
            href="/Deepali_Kumari_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-[#E6E1DB] backdrop-blur-md transition-all hover:border-[#D98242]/40 hover:bg-white/[0.08]"
          >
            Read CV
            <ArrowUpRight size={17} />
          </motion.a>

          <motion.a
            href="/Deepali_Kumari_Resume.pdf"
            download
            whileHover={{ y: -4 }}
            className="inline-flex items-center gap-2 px-4 py-4 text-sm font-semibold text-[#B9B3AC] transition-colors hover:text-[#D98242]"
          >
            <ArrowDownToLine size={17} />
            Download PDF
          </motion.a>
        </motion.div>

        {/* Social links - Correct brand icons */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.label === "Email" ? undefined : "_blank"}
                rel={
                  social.label === "Email"
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={social.label}
                title={social.label}
                whileHover={{ y: -5, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-[#A9ADA9] transition-all duration-300 hover:border-[#D98242]/40 hover:bg-[#B85C27]/10 hover:text-[#D98242]"
              >
                <Icon size={20} />
              </motion.a>
            );
          })}
        </motion.div>
      </div>

      {/* Scroll indicator */}

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[#858985] transition-colors hover:text-[#D98242]"
      >
        <span className="text-[10px] font-medium tracking-[0.3em]">
          SCROLL
        </span>

        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}

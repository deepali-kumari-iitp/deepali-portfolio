
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  Laptop,
  Sparkles,
  Terminal,
  Database,
  Globe,
} from "lucide-react";

const technologies = [
  "C++",
  "Python",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Git & GitHub",
];

const highlights = [
  {
    icon: GraduationCap,
    label: "Education",
    value: "IIT Patna",
    detail: "B.Sc. Computer Science & Data Analytics",
  },
  {
    icon: Code2,
    label: "Focus",
    value: "Software Engineering",
    detail: "Full-Stack Development & DSA",
  },
  {
    icon: Globe,
    label: "Interests",
    value: "Open Source",
    detail: "Building and collaborating",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] bg-[#090909] px-6 py-24 sm:py-32 lg:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-[#B85C27]/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-[#D98242]">
            <span className="h-px w-8 bg-[#D98242]" />
            01 / ABOUT ME
          </p>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-[#F3EDE6] sm:text-5xl lg:text-6xl">
            A little about{" "}
            <span className="text-[#D98242]">me.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#99918A] sm:text-base">
            The person behind the code, the curiosity behind the ideas,
            and the passion behind every project.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

          {/* LEFT: Profile image */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[410px]"
          >
            {/* Decorative glow */}
            <div className="absolute inset-10 rounded-full bg-[#B85C27]/20 blur-[90px]" />

            {/* Image frame */}
            <div className="relative mx-auto aspect-[4/5] max-w-[360px] overflow-hidden rounded-[180px] border border-[#B85C27]/30 bg-gradient-to-b from-[#21150F] to-[#0D0B09] p-2">

              <div className="relative h-full w-full overflow-hidden rounded-[175px] bg-[#17110D]">

                {/* YOUR PROFILE PHOTO */}
                <img
                  src="/deepali-profile.jpg"
                  alt="Deepali Kumari - Software Engineer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />

                {/* Image overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/60 via-transparent to-transparent" />
              </div>
            </div>

            {/* Floating code card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 top-16 flex items-center gap-3 rounded-xl border border-[#B85C27]/25 bg-[#17110F]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-8"
            >
              <Code2 size={20} className="text-[#D98242]" />
              <span className="text-xs font-medium text-[#E8D9CE]">
                Building with code
              </span>
            </motion.div>

            {/* Floating developer card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-xl border border-white/10 bg-[#15120F]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-8"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B85C27]/15">
                <Sparkles size={18} className="text-[#D98242]" />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#F3EDE6]">
                  Always Learning
                </p>
                <p className="mt-1 text-[10px] text-[#99918A]">
                  Growing every day
                </p>
              </div>
            </motion.div>

            {/* Decorative orbit */}
            <div className="pointer-events-none absolute -left-7 top-1/2 hidden h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#17110F] text-[#D98242] lg:flex">
              <Terminal size={21} />
            </div>

            <div className="pointer-events-none absolute -right-5 bottom-24 hidden h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#17110F] text-[#D98242] lg:flex">
              <Database size={21} />
            </div>
          </motion.div>

          {/* RIGHT: About information */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="space-y-8"
          >
            {/* Introduction */}
            <div>
              <div className="mb-5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#D98242] shadow-[0_0_12px_#D98242]" />
                <span className="text-xs font-medium tracking-[0.2em] text-[#D98242]">
                  HELLO, I'M DEEPALI
                </span>
              </div>

              <h3 className="text-3xl font-semibold leading-tight text-[#F3EDE6] sm:text-4xl">
                Turning curiosity into{" "}
                <span className="text-[#D98242]">
                  meaningful work.
                </span>
              </h3>

              <p className="mt-6 text-sm leading-8 text-[#A69B92] sm:text-base">
                I'm Deepali Kumari, a Computer Science & Data Analytics
                undergraduate at IIT Patna, passionate about software
                engineering and building technology that solves real-world
                problems.
              </p>

              <p className="mt-4 text-sm leading-8 text-[#A69B92] sm:text-base">
                I enjoy turning ideas into functional digital experiences,
                exploring frontend and full-stack development, and
                understanding how software systems work behind the scenes.
              </p>

              <p className="mt-4 text-sm leading-8 text-[#A69B92] sm:text-base">
                Beyond coding, I actively explore open-source communities,
                collaborate on projects, and participate in technical
                initiatives that challenge me to think differently.
              </p>
            </div>

            {/* Highlight cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                    whileHover={{ y: -5 }}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors duration-300 hover:border-[#B85C27]/40 hover:bg-[#B85C27]/[0.05]"
                  >
                    <Icon size={20} className="mb-4 text-[#D98242]" />

                    <p className="text-[10px] font-medium uppercase tracking-widest text-[#8B8179]">
                      {item.label}
                    </p>

                    <h4 className="mt-2 text-sm font-semibold text-[#F3EDE6]">
                      {item.value}
                    </h4>

                    <p className="mt-2 text-[11px] leading-5 text-[#99918A]">
                      {item.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Technology stack */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Laptop size={17} className="text-[#D98242]" />

                <h4 className="text-xs font-semibold tracking-[0.18em] text-[#D9C9BC]">
                  TECHNOLOGIES I WORK WITH
                </h4>
              </div>

              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#B85C27]/20 bg-[#B85C27]/[0.06] px-4 py-2 text-xs text-[#C7B7AA] transition-all duration-300 hover:border-[#D98242]/60 hover:bg-[#B85C27]/15 hover:text-[#F3EDE6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-7">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-[#B85C27] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#D98242] hover:shadow-[0_8px_30px_rgba(184,92,39,0.2)]"
              >
                Explore My Work
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-[#D9C9BC] transition-all duration-300 hover:border-[#D98242]/50 hover:text-[#D98242]"
              >
                Let's Connect
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

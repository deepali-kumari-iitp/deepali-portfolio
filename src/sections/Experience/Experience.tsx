
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Code2,
  Users,
  GitBranch,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    role: "Contributor",
    company: "GameHub",
    type: "Winter of Code Social",
    duration: "Dec 2025 – Jul 2026",
    location: "Open Source · Remote",
    icon: GitBranch,
    accent: "#D98242",
    description:
      "Contributed to an open-source project by implementing a Dark Mode and Theme Switcher feature.",
    responsibilities: [
      "Engineered and implemented a Dark Mode feature.",
      "Developed a Theme Switcher to improve user experience.",
      "Successfully merged the implementation into the production branch.",
    ],
    technologies: ["Open Source", "JavaScript", "UI Development", "Git"],
  },
  {
    number: "02",
    role: "Web Developer",
    company: "Dynamisers Solutions",
    type: "Remote",
    duration: "Jan 2026 – Apr 2026",
    location: "Remote",
    icon: Code2,
    accent: "#E9A15B",
    description:
      "Worked on developing and maintaining responsive websites and landing pages.",
    responsibilities: [
      "Developed responsive websites and landing pages.",
      "Worked with HTML, CSS and JavaScript.",
      "Focused on clean, efficient and maintainable frontend code.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  {
    number: "03",
    role: "Frontend Developer",
    company: "SafeHer Travel",
    type: "Project Experience",
    duration: "Project-based",
    location: "Independent Project",
    icon: Code2,
    accent: "#83A9E8",
    description:
      "Designed and developed the frontend of a travel-focused platform to help users discover travel opportunities and connect through shared journeys.",
    responsibilities: [
      "Developed responsive user interfaces using React.",
      "Worked on authentication flows and travel-related user experiences.",
      "Built frontend features for travel posts, route and date matching, and event discovery.",
      "Integrated frontend components with backend APIs.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "REST APIs",
      "MongoDB",
    ],
  },
  {
    number: "04",
    role: "Project Manager",
    company: "KrisLuxEco",
    type: "Part-time",
    duration: "Jul 2026 – Aug 2026",
    location: "Patna, Bihar · Hybrid",
    icon: Users,
    accent: "#B99AE8",
    description:
      "Led cross-functional teams across technology, marketing, operations and sustainability projects.",
    responsibilities: [
      "Led cross-functional teams across multiple project domains.",
      "Planned project timelines and assigned tasks to team members.",
      "Monitored project progress to support timely delivery.",
    ],
    technologies: [
      "Project Management",
      "Team Leadership",
      "Planning",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/[0.07] bg-[#090909] px-6 py-28 lg:px-12"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-[#B85C27]/[0.07] blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-[350px] w-[350px] rounded-full bg-[#D98242]/[0.04] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B85C27]/25 bg-[#B85C27]/[0.08] px-4 py-2">
              <Sparkles size={14} className="text-[#D98242]" />
              <span className="text-[11px] font-semibold tracking-[0.15em] text-[#D98242]">
                PROFESSIONAL JOURNEY
              </span>
            </div>

            <p className="text-sm font-semibold tracking-[0.2em] text-[#D98242]">
              05 / EXPERIENCE
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-[#F3EDE6] sm:text-6xl">
              Experience that{" "}
              <span className="text-[#D98242]">
                shapes me.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-[#A69C94] sm:text-base">
              A journey of building, collaborating and growing
              through software development, open-source
              contributions and leadership.
            </p>
          </div>

          {/* Experience summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex w-fit items-center gap-4 rounded-2xl border border-white/[0.09] bg-[#11100E] px-6 py-5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D98242]/25 bg-[#B85C27]/10">
              <BriefcaseBusiness
                size={23}
                className="text-[#D98242]"
              />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#F3EDE6]">
                04
              </p>
              <p className="mt-1 text-xs text-[#99918A]">
                Experience highlights
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-20">

          {/* Timeline background line */}
          <div className="absolute bottom-12 left-[23px] top-8 hidden w-px bg-white/[0.09] sm:block" />

          {/* Animated timeline line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "calc(100% - 3rem)" }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute left-[23px] top-8 hidden w-px bg-gradient-to-b from-[#D98242] via-[#B85C27] to-transparent sm:block"
            style={{
              boxShadow: "0 0 12px rgba(217,130,66,0.35)",
            }}
          />

          <div className="flex flex-col gap-10 sm:gap-12">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;

              return (
                <motion.article
                  key={experience.number}
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -35 : 35,
                    y: 15,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.12,
                    ease: "easeOut",
                  }}
                  className="relative sm:pl-16"
                >

                  {/* Timeline node */}
                  <div className="absolute left-[12px] top-9 z-10 hidden sm:flex">
                    <div
                      className="relative flex h-6 w-6 items-center justify-center rounded-full border bg-[#100D0B]"
                      style={{
                        borderColor: experience.accent,
                        boxShadow: `0 0 15px ${experience.accent}45`,
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: experience.accent }}
                      />
                    </div>
                  </div>

                  {/* Experience card */}
                  <div className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#15110E] via-[#100E0C] to-[#0D0C0B] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#D98242]/40 hover:shadow-[0_20px_70px_rgba(184,92,39,0.09)] sm:p-9">

                    {/* Hover glow */}
                    <div
                      className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-0 blur-[90px] transition-opacity duration-700 group-hover:opacity-100"
                      style={{
                        backgroundColor: `${experience.accent}20`,
                      }}
                    />

                    {/* Top section */}
                    <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-start">

                      <div className="flex items-start gap-5">

                        {/* Icon */}
                        <div
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                          style={{
                            color: experience.accent,
                            borderColor: `${experience.accent}40`,
                            backgroundColor: `${experience.accent}12`,
                          }}
                        >
                          <Icon size={25} strokeWidth={1.7} />
                        </div>

                        <div>
                          <p className="font-mono text-[11px] tracking-[0.18em] text-[#8B8179]">
                            EXPERIENCE / {experience.number}
                          </p>

                          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#F3EDE6] transition-colors duration-300 group-hover:text-white sm:text-3xl">
                            {experience.role}
                          </h3>

                          <p
                            className="mt-2 text-base font-semibold"
                            style={{ color: experience.accent }}
                          >
                            {experience.company}
                          </p>

                          <p className="mt-1 text-xs text-[#99918A]">
                            {experience.type}
                          </p>
                        </div>
                      </div>

                      {/* Date and location */}
                      <div className="flex flex-col gap-3 md:items-end">

                        <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-2 text-xs text-[#C8BDB4]">
                          <CalendarDays
                            size={14}
                            className="text-[#D98242]"
                          />
                          {experience.duration}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[#99918A]">
                          <MapPin
                            size={14}
                            className="text-[#D98242]"
                          />
                          {experience.location}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="relative mt-8 max-w-3xl text-sm leading-8 text-[#C0B8B0] sm:text-[15px]">
                      {experience.description}
                    </p>

                    {/* Contributions */}
                    <div className="relative mt-8">
                      <div className="flex items-center gap-3">
                        <div className="h-px w-7 bg-[#D98242]/70" />

                        <p className="text-[11px] font-bold tracking-[0.18em] text-[#D98242]">
                          KEY CONTRIBUTIONS
                        </p>
                      </div>

                      <ul className="mt-5 flex flex-col gap-4">
                        {experience.responsibilities.map(
                          (item, itemIndex) => (
                            <motion.li
                              key={item}
                              initial={{ opacity: 0, x: -12 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.4,
                                delay: 0.15 + itemIndex * 0.1,
                              }}
                              className="flex items-start gap-3 text-sm leading-7 text-[#D0C8C0] transition-colors duration-300 hover:text-white"
                            >
                              <CheckCircle2
                                size={17}
                                className="mt-1 shrink-0"
                                style={{ color: experience.accent }}
                              />
                              {item}
                            </motion.li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Technology tags */}
                    <div className="relative mt-9 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
                      {experience.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-white/[0.09] bg-white/[0.035] px-3.5 py-2 text-[11px] font-medium text-[#D2C8BF] transition-all duration-300 hover:border-[#D98242]/50 hover:bg-[#B85C27]/10 hover:text-white"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* Bottom decoration */}
                    <div className="relative mt-7 flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#71665E]">
                        0{index + 1} — CAREER MILESTONE
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="text-[#71665E] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        style={{
                          color: experience.accent,
                        }}
                      />
                    </div>

                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Closing note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center"
        >
          <p className="max-w-lg text-sm leading-7 text-[#8B8179]">
            Every experience is another opportunity to learn,
            build something meaningful and become a better engineer.
          </p>

          <div className="flex items-center gap-2 text-xs font-medium text-[#D98242]">
            <Sparkles size={15} />
            Always growing. Always building.
          </div>
        </motion.div>

      </div>
    </section>
  );
}

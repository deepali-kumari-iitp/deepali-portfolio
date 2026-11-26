
import { motion } from "motion/react";
import {
  GraduationCap,
  Award,
  CalendarDays,
  MapPin,
  BookOpen,
  Sparkles,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Laptop,
  Target,
} from "lucide-react";

const academicFocus = [
  { label: "Computer Science", icon: Code2 },
  { label: "Data Analytics", icon: BrainCircuit },
  { label: "Programming", icon: Laptop },
  { label: "Problem Solving", icon: Target },
];

const semesters = [
  {
    name: "Semester 01",
    cpi: "9.74",
    label: "Semester CPI",
    featured: true,
  },
  {
    name: "Semester 02",
    cpi: "8.85",
    label: "Semester CPI",
    featured: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function Education() {
  return (
    <section
      id="education"
      className="education-section relative isolate overflow-hidden border-t border-white/[0.06] px-6 py-28 lg:px-12"
    >
      {/* Ambient background */}
      <div className="education-glow education-glow-one" />
      <div className="education-glow education-glow-two" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-14"
        >
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#D98242]" />
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D98242]">
              02 / EDUCATION
            </p>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-[#F3EDE6] sm:text-5xl lg:text-6xl"
          >
            Where my journey{" "}
            <span className="text-[#D98242]">begins.</span>
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-center"
          >
            <p className="max-w-xl text-sm leading-7 text-[#AAA19A] sm:text-base">
              Building a strong foundation in computer science,
              analytical thinking and problem-solving.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#A79A90]">
              <Sparkles size={15} className="text-[#D98242]" />
              <span>Learning. Growing. Evolving.</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Main Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="education-card group relative grid overflow-hidden rounded-[24px] border border-[#B85C27]/30 bg-[#100E0C] md:grid-cols-[1.15fr_0.85fr]"
        >

          {/* Left Panel */}
          <div className="education-left relative overflow-hidden p-8 sm:p-10 lg:p-12">

            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#D98242]/[0.08]" />
            <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-[#D98242]/[0.10]" />

            <div className="relative z-10">

              {/* Institute Icon + Status */}
              <div className="flex items-center justify-between">
                <motion.div
                  whileHover={{ rotate: -8, scale: 1.08 }}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D98242]/30 bg-[#B85C27]/10"
                >
                  <GraduationCap
                    size={32}
                    strokeWidth={1.6}
                    className="text-[#E58A43]"
                  />
                </motion.div>

                <span className="rounded-full border border-[#D98242]/25 bg-[#B85C27]/10 px-4 py-2 text-[11px] font-medium tracking-wide text-[#E58A43]">
                  Undergraduate
                </span>
              </div>

              {/* Institute Details */}
              <div className="mt-10">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D98242]">
                  INDIAN INSTITUTE OF TECHNOLOGY
                </p>

                <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#F5F0EA] sm:text-4xl">
                  IIT Patna
                </h3>

                <p className="mt-4 max-w-lg text-base font-medium leading-7 text-[#D1C5BA]">
                  B.Sc. (Hons) in Computer Science & Data Analytics
                </p>
              </div>

              {/* Timeline Details */}
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">

                <div className="flex items-center gap-2.5 text-sm text-[#AAA19A]">
                  <CalendarDays size={16} className="text-[#D98242]" />
                  2024 – 2027
                </div>

                <div className="flex items-center gap-2.5 text-sm text-[#AAA19A]">
                  <MapPin size={16} className="text-[#D98242]" />
                  Patna, Bihar, India
                </div>

              </div>

              {/* Divider */}
              <div className="my-9 h-px bg-gradient-to-r from-[#D98242]/40 via-white/[0.10] to-transparent" />

              {/* Academic Focus */}
              <div>
                <div className="mb-5 flex items-center gap-2.5">
                  <BookOpen size={18} className="text-[#D98242]" />
                  <h4 className="text-sm font-semibold text-[#F3EDE6]">
                    Academic Focus
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {academicFocus.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -4 }}
                        className="flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] px-4 py-2.5 text-xs font-medium text-[#E2D8D0] transition-colors hover:border-[#D98242]/40 hover:bg-[#B85C27]/10"
                      >
                        <Icon size={14} className="text-[#D98242]" />
                        {item.label}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>

          {/* Right Panel - Academic Performance */}
          <div className="education-right relative border-t border-white/[0.08] p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">

            <div className="relative z-10">

              {/* Performance Heading */}
              <div className="mb-9 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D98242]/20 bg-[#B85C27]/10">
                  <Award size={20} className="text-[#D98242]" />
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[#F3EDE6]">
                    Academic Performance
                  </h4>
                  <p className="mt-1 text-xs text-[#948981]">
                    Semester-wise academic performance
                  </p>
                </div>
              </div>

              {/* CPI Cards */}
              <div className="space-y-4">
                {semesters.map((semester, index) => (
                  <motion.div
                    key={semester.name}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.2 + index * 0.15,
                    }}
                    whileHover={{ y: -5, scale: 1.015 }}
                    className={`semester-card relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
                      semester.featured
                        ? "border-[#B85C27]/55 bg-[#B85C27]/[0.09]"
                        : "border-white/[0.09] bg-white/[0.025]"
                    }`}
                  >
                    <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#D98242]/[0.06] blur-2xl" />

                    <div className="relative flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[#A99B91]">
                          {semester.name}
                        </p>

                        <motion.p
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: 0.35 + index * 0.15,
                            duration: 0.5,
                          }}
                          className="mt-3 text-4xl font-bold tracking-tight text-[#E58A43] tabular-nums sm:text-5xl"
                        >
                          {semester.cpi}
                        </motion.p>
                      </div>

                      <div className="pb-1 text-right">
                        <p className="text-[10px] text-[#968A80]">
                          {semester.label}
                        </p>

                        {semester.featured && (
                          <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] font-medium text-[#D98242]">
                            <Sparkles size={12} />
                            Strong start
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/[0.08]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Number(semester.cpi) / 10 * 100}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          delay: 0.4 + index * 0.2,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-[#B85C27] to-[#E58A43]"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Performance Note */}
              <div className="mt-7 flex items-start gap-2.5">
                <Sparkles
                  size={14}
                  className="mt-0.5 shrink-0 text-[#D98242]"
                />
                <p className="text-[11px] leading-6 text-[#82776F]">
                  Individual semester CPI scores. These are not
                  cumulative CGPA figures.
                </p>
              </div>

            </div>
          </div>

          {/* Bottom decorative line */}
          <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#D98242]/50 to-transparent" />

        </motion.div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-7 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-xs text-[#80766E]">
            Every semester is another opportunity to grow.
          </p>

          <div className="flex items-center gap-2 text-xs font-medium text-[#D98242]">
            <GraduationCap size={16} />
            Building my future, one step at a time.
            <ArrowUpRight size={14} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

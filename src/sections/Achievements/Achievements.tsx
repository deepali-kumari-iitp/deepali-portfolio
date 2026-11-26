
import { motion } from "motion/react";
import {
  Trophy,
  Award,
  Users,
  ArrowUpRight,
  Sparkles,
  Medal,
  Star,
} from "lucide-react";

const achievements = [
  {
    number: "01",
    title: "National Semi-Finalist",
    organization: "Flipkart GRiD 8.0",
    category: "NATIONAL LEVEL HACKATHON",
    year: "2026",
    description:
      "Recognized as a National Semi-Finalist in Flipkart GRiD 8.0, a national-level technology competition.",
    icon: Trophy,
    featured: true,
  },
  {
    number: "02",
    title: "Open Source Contributor",
    organization: "GirlScript Summer of Code",
    category: "OPEN SOURCE",
    year: "2026",
    description:
      "Contributed to open-source development through collaborative projects and community-driven initiatives.",
    icon: Award,
    featured: false,
  },
  {
    number: "03",
    title: "Campus Lead",
    organization: "Open Source Connect Global",
    category: "LEADERSHIP",
    year: "2026",
    description:
      "Taking an active leadership role in connecting students with open-source opportunities and community initiatives.",
    icon: Users,
    featured: false,
  },
];

export default function Achievements() {
  const featured = achievements[0];

  const FeaturedIcon = featured.icon;

  return (
    <section
      id="achievements"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/[0.07] bg-[#090909] px-6 py-28 lg:px-12"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-[#B85C27]/[0.07] blur-[150px]" />

      <div className="pointer-events-none absolute -left-40 bottom-10 h-[350px] w-[350px] rounded-full bg-[#D98242]/[0.045] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B85C27]/25 bg-[#B85C27]/[0.08] px-4 py-2">
              <Sparkles size={14} className="text-[#D98242]" />
              <span className="text-[11px] font-semibold tracking-[0.15em] text-[#D98242]">
                RECOGNITION & MILESTONES
              </span>
            </div>

            <p className="text-sm font-semibold tracking-[0.2em] text-[#D98242]">
              06 / ACHIEVEMENTS
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-[#F3EDE6] sm:text-6xl">
              Milestones along{" "}
              <span className="text-[#D98242]">
                the way.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-[#A69C94] sm:text-base">
              Every contribution, recognition and opportunity
              represents another step in my journey of learning,
              building and growing in technology.
            </p>
          </div>

          {/* Achievement counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex w-fit items-center gap-4 rounded-2xl border border-white/[0.09] bg-[#11100E] px-6 py-5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D98242]/25 bg-[#B85C27]/10">
              <Medal size={24} className="text-[#D98242]" />
            </div>

            <div>
              <p className="text-2xl font-bold text-[#F3EDE6]">
                03
              </p>
              <p className="mt-1 text-xs text-[#99918A]">
                Featured milestones
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Featured achievement */}
        <motion.article
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="group relative mt-16 overflow-hidden rounded-3xl border border-[#B85C27]/30 bg-gradient-to-br from-[#1C130E] via-[#120F0C] to-[#0D0C0B] p-7 transition-all duration-500 hover:border-[#D98242]/55 hover:shadow-[0_20px_80px_rgba(184,92,39,0.09)] sm:p-12"
        >
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-20 -top-28 h-96 w-96 rounded-full bg-[#D98242]/[0.09] blur-[110px] transition-opacity duration-700 group-hover:bg-[#D98242]/[0.14]" />

          <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#D98242]/40 to-transparent" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.4fr_0.8fr]">

            {/* Featured content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D98242]/30 bg-[#D98242]/10 px-4 py-2">
                <Sparkles size={14} className="text-[#D98242]" />
                <span className="text-[10px] font-bold tracking-[0.17em] text-[#D98242]">
                  FEATURED RECOGNITION
                </span>
              </div>

              <p className="mt-9 font-mono text-xs tracking-[0.2em] text-[#A58B78]">
                {featured.category} · {featured.year}
              </p>

              <h3 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#F3EDE6] sm:text-5xl">
                {featured.title.split("National ")[1] ? (
                  <>
                    National{" "}
                    <span className="text-[#D98242]">
                      Semi-Finalist.
                    </span>
                  </>
                ) : (
                  featured.title
                )}
              </h3>

              <p className="mt-4 text-lg font-semibold text-[#E9A15B]">
                {featured.organization}
              </p>

              <p className="mt-5 max-w-xl text-sm leading-8 text-[#B6A69A] sm:text-base">
                {featured.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-[#D98242]/25 bg-[#D98242]/[0.08] px-4 py-3 text-sm font-medium text-[#E9A15B]">
                  <Trophy size={17} />
                  National Level Recognition
                </div>

                <div className="inline-flex items-center gap-2 text-xs text-[#8B8179]">
                  <Star size={15} className="text-[#D98242]" />
                  2026
                </div>
              </div>
            </div>

            {/* Trophy artwork */}
            <div className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center">

              {/* Animated rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[95%] w-[95%] rounded-full border border-dashed border-[#D98242]/20"
              />

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 28,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[76%] w-[76%] rounded-full border border-[#D98242]/25"
              />

              <div className="absolute h-[58%] w-[58%] rounded-full border border-[#D98242]/20 bg-[#D98242]/[0.035]" />

              {/* Trophy icon */}
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 flex h-32 w-32 items-center justify-center rounded-[30px] border border-[#D98242]/40 bg-gradient-to-br from-[#321E12] to-[#140E0A] shadow-[0_0_65px_rgba(217,130,66,0.14)] sm:h-36 sm:w-36"
              >
                <FeaturedIcon
                  size={72}
                  strokeWidth={1.1}
                  className="text-[#E99A52]"
                />
              </motion.div>

              {/* Decorative stars */}
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute right-8 top-8"
              >
                <Sparkles size={22} className="text-[#D98242]" />
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.25, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute bottom-9 left-8"
              >
                <Star size={18} className="text-[#D98242]" />
              </motion.div>
            </div>
          </div>

          <div className="relative mt-10 flex flex-col justify-between gap-3 border-t border-white/[0.09] pt-6 sm:flex-row sm:items-center">
            <p className="text-xs font-medium tracking-[0.15em] text-[#8B8179]">
              FLIPKART EARLY CAREERS
            </p>

            <span className="flex items-center gap-2 text-xs text-[#D98242]">
              <Sparkles size={14} />
              A milestone worth celebrating
            </span>
          </div>
        </motion.article>

        {/* Other achievements */}
        <div className="mt-7 grid gap-6 md:grid-cols-2">

          {achievements.slice(1).map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#15110E] to-[#0D0C0B] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#D98242]/45 hover:shadow-[0_20px_60px_rgba(184,92,39,0.08)] sm:p-9"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#B85C27]/[0.07] opacity-0 blur-[80px] transition-opacity duration-700 group-hover:opacity-100" />

                <div className="relative">

                  {/* Card header */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#8B8179]">
                      MILESTONE / {item.number}
                    </span>

                    <span className="rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-1.5 text-xs text-[#BEB3AA]">
                      {item.year}
                    </span>
                  </div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="mt-9 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D98242]/25 bg-[#B85C27]/[0.10] shadow-[0_0_25px_rgba(184,92,39,0.06)]"
                  >
                    <Icon
                      size={29}
                      strokeWidth={1.6}
                      className="text-[#E29451]"
                    />
                  </motion.div>

                  {/* Content */}
                  <p className="mt-8 text-[10px] font-bold tracking-[0.19em] text-[#D98242]">
                    {item.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#F3EDE6] transition-colors duration-300 group-hover:text-white sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-semibold text-[#E09A5B]">
                    {item.organization}
                  </p>

                  <p className="mt-5 min-h-[76px] text-sm leading-7 text-[#B5AAA1]">
                    {item.description}
                  </p>

                  {/* Bottom */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-6">
                    <div className="flex items-center gap-2 text-xs text-[#8B8179]">
                      <Award size={15} className="text-[#D98242]" />
                      Recognition · {item.year}
                    </div>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.09] text-[#D98242] transition-all duration-300 group-hover:border-[#D98242]/40 group-hover:bg-[#B85C27]/10">
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </div>

                </div>
              </motion.article>
            );
          })}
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
            Small steps, meaningful contributions and milestones
            that keep me motivated to aim higher.
          </p>

          <div className="flex items-center gap-2 text-xs font-medium text-[#D98242]">
            <Sparkles size={15} />
            Learn. Contribute. Grow.
          </div>
        </motion.div>

      </div>
    </section>
  );
}

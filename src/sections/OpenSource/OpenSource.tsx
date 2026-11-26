
import { motion } from "motion/react";
import {
  GitBranch,
  GitPullRequest,
  Users,
  Code2,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

const contributions = [
  {
    number: "01",
    role: "Open Source Contributor",
    organization: "GirlScript Summer of Code",
    type: "COMMUNITY CONTRIBUTION",
    description:
      "Participating in collaborative open-source development, exploring real-world codebases and contributing to community-driven projects.",
    activities: [
      "Collaborative development",
      "Git and GitHub workflows",
      "Community engagement",
    ],
    icon: GitBranch,
    status: "Contributor",
  },
  {
    number: "02",
    role: "Contributor",
    organization: "GameHub",
    type: "WINTER OF CODE SOCIAL",
    description:
      "Contributed to an open-source project by implementing Dark Mode and Theme Switcher features to improve the overall user experience.",
    activities: [
      "Implemented Dark Mode",
      "Developed Theme Switcher",
      "Merged implementation into production branch",
    ],
    icon: GitPullRequest,
    status: "Merged Contribution",
  },
  {
    number: "03",
    role: "Campus Lead",
    organization: "Open Source Connect Global",
    type: "COMMUNITY LEADERSHIP",
    description:
      "Representing and promoting open-source culture by connecting students with collaborative learning and contribution opportunities.",
    activities: [
      "Community engagement",
      "Open-source awareness",
      "Student collaboration",
    ],
    icon: Users,
    status: "Campus Lead",
  },
];

export default function OpenSource() {
  return (
    <section
      id="opensource"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] px-6 py-28 lg:px-12"
    >
      <div className="pointer-events-none absolute left-[-180px] top-40 h-96 w-96 rounded-full bg-[#B85C27]/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-medium tracking-widest text-[#D98242]">
            07 / OPEN SOURCE
          </p>

          <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Building together.
            <br />
            <span className="text-[#D98242]">
              Contributing forward.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-[#99918A]">
            Beyond personal projects, I enjoy collaborating with
            developer communities, contributing to shared codebases
            and learning from open-source ecosystems.
          </p>
        </motion.div>

        {/* Contribution Summary */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            {
              value: "Community",
              label: "Collaborative Learning",
            },
            {
              value: "Code",
              label: "Real-world Contributions",
            },
            {
              value: "Leadership",
              label: "Community Building",
            },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border border-white/[0.08] bg-[#100E0C] p-6"
            >
              <p className="text-xl font-semibold text-[#D98242]">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-[#99918A]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Contribution Cards */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {contributions.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className={`group rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-9 ${
                  index === 1
                    ? "border-[#B85C27]/30 bg-[#17110D]"
                    : "border-white/[0.08] bg-[#100E0C] hover:border-[#B85C27]/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#8B8179]">
                    CONTRIBUTION / {item.number}
                  </span>

                  <span className="rounded-full border border-[#B85C27]/25 bg-[#B85C27]/10 px-3 py-1.5 text-[10px] text-[#D98242]">
                    {item.status}
                  </span>
                </div>

                <div className="mt-9 flex h-14 w-14 items-center justify-center rounded-xl border border-[#B85C27]/20 bg-[#B85C27]/10">
                  <Icon
                    size={27}
                    strokeWidth={1.5}
                    className="text-[#D98242]"
                  />
                </div>

                <p className="mt-7 text-[10px] tracking-[0.18em] text-[#D98242]">
                  {item.type}
                </p>

                <h3 className="mt-3 text-2xl font-semibold">
                  {item.organization}
                </h3>

                <p className="mt-2 text-sm text-[#B9A79A]">
                  {item.role}
                </p>

                <p className="mt-5 text-sm leading-7 text-[#99918A]">
                  {item.description}
                </p>

                <div className="mt-7 border-t border-white/[0.07] pt-6">
                  <p className="mb-4 text-xs font-medium tracking-wider text-[#E6D9CE]">
                    KEY CONTRIBUTIONS
                  </p>

                  <ul className="space-y-3">
                    {item.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-3 text-sm text-[#99918A]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D98242]" />
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
                  <span className="text-xs text-[#8B8179]">
                    Open Source Journey
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-[#D98242] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-[#B85C27]/20 bg-gradient-to-r from-[#21150F] to-[#100E0C] p-8 sm:flex-row sm:items-center"
        >
          <div>
            <div className="flex items-center gap-3">
              <Code2 className="text-[#D98242]" size={23} />
              <h3 className="text-xl font-semibold">
                Explore my code.
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-[#99918A]">
              Explore my repositories, projects and contributions
              on GitHub.
            </p>
          </div>

          <a
            href="https://github.com/deepali-kumari-iitp"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B85C27] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#D98242]"
          >
            Visit GitHub
            <ExternalLink size={16} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

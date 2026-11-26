
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Send,
  Code2,
  Sparkles,
  MessageCircle,
} from "lucide-react";

import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";

const socialLinks = [
  {
    label: "GitHub",
    value: "Explore my repositories",
    href: "https://github.com/deepali-kumari-iitp",
    icon: SiGithub,
  },
  {
    label: "LinkedIn",
    value: "Let's connect professionally",
    href: "https://www.linkedin.com/in/deepali-kumari-545a23314/",
    icon: FaLinkedinIn,
  },
  {
    label: "Email",
    value: "Send me a message",
    href: "mailto:deepalixyz01@gmail.com",
    icon: Mail,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/[0.08] bg-[#090909] px-6 py-28 lg:px-12"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-[#B85C27]/[0.09] blur-[140px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#D98242]/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D98242]" />
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D98242]">
              08 / GET IN TOUCH
            </p>
          </div>

          <h2 className="mt-7 max-w-4xl text-4xl font-bold leading-[1.15] tracking-tight text-[#F3EDE6] sm:text-6xl lg:text-7xl">
            Let's create something
            <br />
            <span className="bg-gradient-to-r from-[#EDBD95] via-[#D98242] to-[#B85C27] bg-clip-text text-transparent">
              meaningful together.
            </span>
          </h2>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
            Have an interesting idea, internship opportunity or
            project in mind? I'd love to hear from you.
            Let's connect, collaborate and build something impactful.
          </p>
        </motion.div>

        {/* Main contact card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="group relative mt-16 grid overflow-hidden rounded-3xl border border-[#D98242]/20 bg-gradient-to-br from-[#19110D] via-[#100E0C] to-[#0C0B0A] shadow-[0_20px_80px_rgba(184,92,39,0.06)] md:grid-cols-[1.2fr_0.8fr]"
        >

          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D98242]/[0.08] blur-[100px] transition-all duration-700 group-hover:bg-[#D98242]/[0.14]" />

          {/* Left content */}
          <div className="relative p-8 sm:p-12 lg:p-14">

            <motion.div
              whileHover={{ rotate: 8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 250 }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D98242]/30 bg-[#D98242]/10 shadow-[0_0_35px_rgba(217,130,66,0.08)]"
            >
              <MessageCircle
                size={29}
                strokeWidth={1.6}
                className="text-[#E89A5B]"
              />
            </motion.div>

            <p className="mt-10 text-xs font-semibold tracking-[0.2em] text-[#D98242]">
              LET'S START A CONVERSATION
            </p>

            <h3 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Have something in mind?
            </h3>

            <p className="mt-5 max-w-lg text-sm leading-8 text-white/65 sm:text-base">
              Whether it's a software engineering opportunity,
              an exciting collaboration or just a conversation
              about technology, my inbox is always open.
            </p>

            {/* Email CTA */}
            <motion.a
              href="mailto:deepalixyz01@gmail.com"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group/button mt-10 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#B85C27] to-[#D98242] px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(184,92,39,0.2)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(184,92,39,0.35)]"
            >
              <Send size={16} />
              Let's Talk
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover/button:-translate-y-1 group-hover/button:translate-x-1"
              />
            </motion.a>

            {/* Availability */}
            <div className="mt-12 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              <span className="text-xs font-medium text-white/65">
                Open to internships & collaborations
              </span>
            </div>
          </div>

          {/* Right content */}
          <div className="relative border-t border-white/[0.08] bg-white/[0.015] p-8 sm:p-12 md:border-l md:border-t-0 lg:p-14">

            <div className="flex items-center gap-3">
              <Sparkles size={17} className="text-[#D98242]" />
              <p className="text-xs font-semibold tracking-[0.2em] text-white/55">
                CONNECT WITH ME
              </p>
            </div>

            {/* Social links */}
            <div className="mt-9 flex flex-col gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.label === "Email" ? undefined : "_blank"}
                    rel={social.label === "Email" ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.25 + index * 0.12 }}
                    whileHover={{ x: 6 }}
                    className="group/link flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-300 hover:border-[#D98242]/40 hover:bg-[#D98242]/[0.07]"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white transition-all duration-300 group-hover/link:border-[#D98242]/30 group-hover/link:bg-[#D98242]/10 group-hover/link:text-[#E89A5B]">
                        <Icon size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-white">
                          {social.label}
                        </p>
                        <p className="mt-1 text-xs text-white/45">
                          {social.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-white/40 transition-all duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-hover/link:text-[#D98242]"
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* Opportunity card */}
            <div className="mt-8 rounded-2xl border border-[#D98242]/20 bg-gradient-to-br from-[#B85C27]/10 to-transparent p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D98242]/10">
                  <Code2 size={19} className="text-[#E89A5B]" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Let's build together
                  </p>
                  <p className="mt-1 text-xs text-white/45">
                    Ideas become reality through code.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <p className="text-xs text-white/40">
            Have a great idea? My inbox is just one click away.
          </p>

          <div className="flex items-center gap-2 text-xs font-medium text-[#D98242]">
            <Sparkles size={14} />
            Always open to meaningful connections.
          </div>
        </motion.div>

      </div>
    </section>
  );
}

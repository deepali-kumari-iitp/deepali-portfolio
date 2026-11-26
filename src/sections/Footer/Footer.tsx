
import { motion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  Sparkles,
} from "lucide-react";

import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const socials = [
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

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#090909] px-6 lg:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#B85C27]/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-8 border-b border-white/[0.08] py-16 md:flex-row md:items-center"
        >
          <div>
            <div className="mb-5 flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#D98242]">
              <Sparkles size={15} />
              HAVE A PROJECT IN MIND?
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-[#F3EDE6] sm:text-5xl">
              Let's create something
              <br />
              <span className="text-[#D98242]">
                meaningful together.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#99918A]">
              Open to software engineering opportunities,
              meaningful collaborations and interesting ideas.
            </p>
          </div>

          <a
            href="mailto:deepalixyz01@gmail.com"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#B85C27] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#D98242] hover:shadow-[0_10px_35px_rgba(184,92,39,0.2)]"
          >
            Get in touch
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>

        {/* Footer content */}
        <div className="grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <a
              href="#home"
              aria-label="Back to homepage"
              className="group inline-flex flex-col"
            >
              <span className="text-2xl font-bold tracking-tight text-[#F3EDE6]">
                Deepali
                <span className="text-[#D98242]">.</span>
              </span>

              <span className="hero-signature -mt-1 text-4xl text-[#D98242] transition-transform duration-300 group-hover:translate-x-2">
                Kumari
              </span>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#99918A]">
              Computer Science undergraduate at IIT Patna,
              passionate about building thoughtful digital
              experiences through technology.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#B85C27]/20 bg-[#B85C27]/[0.06] px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[#D98242]" />
              <span className="text-[11px] font-medium text-[#C5B8AE]">
                Aspiring Software Engineer
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D98242]">
              NAVIGATION
            </p>

            <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex w-fit items-center gap-2 text-sm text-[#B9A79A] transition-colors duration-300 hover:text-[#F3EDE6]"
                >
                  <span className="h-1 w-1 rounded-full bg-[#D98242] opacity-0 transition-opacity group-hover:opacity-100" />
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social links */}
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D98242]">
              LET'S CONNECT
            </p>

            <p className="mt-7 text-sm leading-7 text-[#99918A]">
              Have a question, opportunity or just want
              to talk about technology? Feel free to reach out.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={
                      social.label === "Email" ? undefined : "_blank"
                    }
                    rel={
                      social.label === "Email" ? undefined : "noopener noreferrer"
                    }
                    aria-label={social.label}
                    title={social.label}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.025] text-[#C5B8AE] transition-all duration-300 hover:border-[#D98242]/50 hover:bg-[#B85C27]/10 hover:text-[#D98242]"
                  >
                    <Icon size={19} />
                  </motion.a>
                );
              })}
            </div>

            <a
              href="mailto:deepalixyz01@gmail.com"
              className="group mt-6 inline-flex items-center gap-2 text-sm text-[#D98242] hover:text-[#F3EDE6]"
            >
              deepalixyz01@gmail.com
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-white/[0.08] py-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-[#77706A]">
            © {new Date().getFullYear()} Deepali Kumari.
            All rights reserved.
          </p>

          <p className="text-xs text-[#77706A]">
            Designed & developed with
            <span className="mx-1 text-[#D98242]">♥</span>
            and code.
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-3 text-xs font-medium text-[#B9A79A] transition-colors hover:text-[#D98242]"
          >
            BACK TO TOP

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-[#D98242]/50 group-hover:bg-[#B85C27]/10">
              <ArrowUp
                size={16}
                className="transition-transform group-hover:-translate-y-1"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

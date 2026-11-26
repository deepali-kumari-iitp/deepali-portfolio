
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navigation
        .map((item) => document.querySelector(item.href))
        .filter(Boolean);

      let current = "Home";

      sections.forEach((section) => {
        const rect = section!.getBoundingClientRect();

        if (rect.top <= 150) {
          current = section!.id.charAt(0).toUpperCase() +
            section!.id.slice(1);
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      initial={{ y: -25, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-[100] border-b transition-all duration-300 ${
        scrolled
          ? "border-white/[0.08] bg-[#090909]/85 shadow-lg backdrop-blur-xl"
          : "border-transparent bg-[#090909]/30 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-[25px] font-bold tracking-tight text-[#F3EDE6] transition-colors hover:text-white"
        >
          Deepali<span className="text-[#D98242]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`group relative py-2 text-[13px] font-medium transition-colors duration-300 ${
                active === item.label
                  ? "text-[#F3EDE6]"
                  : "text-[#99918A] hover:text-[#F3EDE6]"
              }`}
            >
              {item.label}

              <span
                className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#D98242] transition-all duration-300 ${
                  active === item.label
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="group hidden items-center gap-2 border-b border-[#B85C27]/60 py-2 text-[13px] font-semibold text-[#F3EDE6] transition-all duration-300 hover:border-[#D98242] hover:text-[#D98242] md:flex"
        >
          Let's Talk
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="p-2 text-[#F3EDE6] transition-colors hover:text-[#D98242] md:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#090909]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col px-7 py-5">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActive(item.label);
                    closeMenu();
                  }}
                  className={`border-b border-white/[0.06] py-4 text-sm transition-colors ${
                    active === item.label
                      ? "text-[#D98242]"
                      : "text-[#B5ADA5] hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#D98242]"
              >
                Let's Talk <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

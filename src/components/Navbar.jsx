import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { FiDownload, FiSearch } from "react-icons/fi";
import { personalInfo } from "../data/personalInfo";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" }
];

export default function Navbar({ onOpenCommandPalette }) {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      // If near the bottom of the page, highlight Contact
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection("contact");
        return;
      }

      const sections = ["home", "about", "skills", "projects", "experience", "contact"];
      const triggerLine = scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (!el) continue;
        const docTop = el.getBoundingClientRect().top + scrollY;
        if (docTop <= triggerLine) {
          setActiveSection(sections[i]);
          return;
        }
      }

      setActiveSection("home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    const id = href.substring(1);
    setActiveSection(id);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-2.5 bg-white/80 dark:bg-[#070916]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 shadow-lg shadow-black/5 dark:shadow-black/40"
          : "py-4 bg-white/40 dark:bg-[#070916]/40 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Brand Logo: Gradient 'S' + Saad */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex items-center gap-2.5 group focus:outline-none shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#853BFF] to-[#258BFF] flex items-center justify-center text-white font-display font-extrabold text-lg shadow-md shadow-[#853BFF]/30 group-hover:scale-105 transition-transform">
            S
          </div>
          <span className="text-lg font-display font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-[#853BFF] transition-colors">
            {personalInfo.shortName}
          </span>
        </a>

        {/* Center Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-0.5 lg:gap-2"
        >
          {navLinks.map((link) => {
            const id = link.href.substring(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative px-2.5 lg:px-3.5 py-2 text-xs lg:text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? "text-slate-900 dark:text-white font-semibold"
                    : "text-slate-600 hover:text-slate-900 dark:text-[#A7AEC4] dark:hover:text-white"
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute left-2.5 right-2.5 lg:left-3 lg:right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#853BFF] to-[#258BFF]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Command Hub (⌘K), Download Resume & Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open Command Center (Ctrl+K)"
            title="Command Center (Ctrl+K)"
            className="inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-full text-xs font-mono text-slate-700 dark:text-[#A7AEC4] hover:text-[#853BFF] dark:hover:text-white btn-glass-outline whitespace-nowrap"
          >
            <FiSearch className="w-3.5 h-3.5 text-[#853BFF] dark:text-[#A78BFA]" />
            <span className="hidden xl:inline text-[11px] font-semibold">Ctrl+K</span>
          </button>

          <a
            href={personalInfo.resume.downloadUrl}
            download={personalInfo.resume.filename}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-full text-xs font-semibold text-slate-800 dark:text-white btn-glass-outline whitespace-nowrap"
          >
            <span className="md:hidden lg:inline">Download Resume</span>
            <span className="hidden md:inline lg:hidden">Resume</span>
            <FiDownload className="w-3.5 h-3.5 text-[#853BFF] dark:text-[#A78BFA]" />
          </a>

          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl btn-glass-outline text-slate-800 dark:text-white"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FaTimes className="w-4 h-4" /> : <FaBars className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#0D1020]/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-[#853BFF]/15 to-[#258BFF]/15 text-[#853BFF] dark:text-white border border-[#853BFF]/30 font-semibold"
                        : "text-slate-700 hover:bg-slate-100 dark:text-[#A7AEC4] dark:hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}

              <div className="pt-2">
                <a
                  href={personalInfo.resume.downloadUrl}
                  download={personalInfo.resume.filename}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white btn-gradient-primary"
                >
                  <span>Download Resume</span>
                  <FiDownload className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

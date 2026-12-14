import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiCode,
  FiBriefcase,
  FiUser,
  FiClock,
  FiMail,
  FiDownload,
  FiExternalLink,
  FiCopy,
  FiCheck,
  FiSun,
  FiMoon
} from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { personalInfo } from "../data/personalInfo";
import { projectsData } from "../data/projectsData";

export default function CommandPalette({ isOpen, onClose, onSelectProject }) {
  const { isDark, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const handleClose = useCallback(() => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) handleClose();
        else window.dispatchEvent(new CustomEvent("open-saad-command-palette"));
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  const scrollTo = (id) => {
    handleClose();
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const actions = [
    // Navigation
    { id: "nav-home", group: "Navigate", title: "Home", subtitle: "Top overview & developer workspace", icon: <FiCode className="text-[#853BFF]" />, shortcut: "G H", run: () => scrollTo("home") },
    { id: "nav-about", group: "Navigate", title: "About Me", subtitle: "Mohammed Saad Shaikh profile & journey", icon: <FiUser className="text-[#258BFF]" />, shortcut: "G A", run: () => scrollTo("about") },
    { id: "nav-skills", group: "Navigate", title: "My Skills", subtitle: "Frontend, Backend, Database, Mobile & Tools", icon: <FiCode className="text-[#853BFF]" />, shortcut: "G S", run: () => scrollTo("skills") },
    { id: "nav-projects", group: "Navigate", title: "Projects Catalog", subtitle: "Explore all 10 public GitHub projects", icon: <FiBriefcase className="text-[#258BFF]" />, shortcut: "G P", run: () => scrollTo("projects") },
    { id: "nav-exp", group: "Navigate", title: "Experience & GitHub", subtitle: "Tenup Software internship & contribution graph", icon: <FiClock className="text-[#853BFF]" />, shortcut: "G E", run: () => scrollTo("experience") },
    { id: "nav-contact", group: "Navigate", title: "Contact Me", subtitle: "Send a direct inquiry via Resend", icon: <FiMail className="text-[#258BFF]" />, shortcut: "G C", run: () => scrollTo("contact") },

    // Quick Actions
    {
      id: "act-email",
      group: "Quick Actions",
      title: copiedEmail ? "Copied to Clipboard!" : `Copy Email (${personalInfo.email})`,
      subtitle: "One-click copy to reach out directly",
      icon: copiedEmail ? <FiCheck className="text-emerald-400" /> : <FiCopy className="text-[#853BFF]" />,
      shortcut: "C",
      run: () => {
        navigator.clipboard.writeText(personalInfo.email);
        setCopiedEmail(true);
        setTimeout(() => {
          setCopiedEmail(false);
          handleClose();
        }, 900);
      }
    },
    {
      id: "act-resume",
      group: "Quick Actions",
      title: "Download Resume (PDF)",
      subtitle: personalInfo.resume.filename,
      icon: <FiDownload className="text-emerald-400" />,
      shortcut: "D",
      run: () => {
        handleClose();
        const a = document.createElement("a");
        a.href = personalInfo.resume.downloadUrl;
        a.download = personalInfo.resume.filename;
        a.click();
      }
    },
    {
      id: "act-theme",
      group: "Quick Actions",
      title: `Switch to ${isDark ? "Light" : "Dark"} Theme`,
      subtitle: "Toggle visual color scheme",
      icon: isDark ? <FiSun className="text-amber-300" /> : <FiMoon className="text-[#853BFF]" />,
      shortcut: "T",
      run: () => {
        toggleTheme();
        handleClose();
      }
    },
    {
      id: "act-github",
      group: "Links",
      title: "Open GitHub Profile (@Saad2607)",
      subtitle: personalInfo.social.github,
      icon: <FaGithub />,
      external: true,
      run: () => {
        handleClose();
        window.open(personalInfo.social.github, "_blank", "noopener,noreferrer");
      }
    },
    {
      id: "act-linkedin",
      group: "Links",
      title: "Open LinkedIn Profile",
      subtitle: "Mohammed Saad Shaikh",
      icon: <FaLinkedinIn className="text-[#258BFF]" />,
      external: true,
      run: () => {
        handleClose();
        window.open(personalInfo.social.linkedin, "_blank", "noopener,noreferrer");
      }
    },

    // Verified Projects
    ...projectsData.map((p) => ({
      id: `proj-${p.id}`,
      group: p.liveUrl ? "Live on Vercel" : "GitHub Project",
      title: p.title,
      subtitle: `${p.subtitle} • ${p.technologies.slice(0, 3).join(", ")}`,
      icon: <FiBriefcase className={p.liveUrl ? "text-emerald-400" : "text-[#853BFF]"} />,
      external: Boolean(p.liveUrl),
      run: () => {
        handleClose();
        onSelectProject(p);
      }
    }))
  ];

  const filtered = actions.filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q)
    );
  });

  const handleKeyDownInput = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/70 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio Command Center"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0D1020] border border-slate-200 dark:border-[#853BFF]/35 shadow-2xl shadow-[#853BFF]/20 overflow-hidden text-slate-900 dark:text-white"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-white/10">
              <FiSearch className="w-4 h-4 text-[#853BFF] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDownInput}
                placeholder="Search projects, sections, resume, or actions..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-[#A7AEC4]"
              />
              <button
                type="button"
                onClick={handleClose}
                className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-100 dark:bg-[#121629] text-slate-500 dark:text-[#A7AEC4] border border-slate-200 dark:border-white/10"
              >
                ESC
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-[58vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-500 dark:text-[#A7AEC4]">
                  No commands or projects matching &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                        active
                          ? "bg-gradient-to-r from-[#853BFF] to-[#258BFF] text-white"
                          : "hover:bg-slate-100 dark:hover:bg-white/5 text-slate-800 dark:text-slate-100"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            active ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-[#121629]"
                          }`}
                        >
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold truncate flex items-center gap-1.5">
                            <span>{item.title}</span>
                            {item.external && <FiExternalLink className="w-3 h-3 opacity-75 shrink-0" />}
                          </div>
                          <div className={`text-[11px] truncate ${active ? "text-white/80" : "text-slate-500 dark:text-[#A7AEC4]"}`}>
                            {item.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono ${
                            active ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-[#121629] text-slate-500 dark:text-[#A7AEC4]"
                          }`}
                        >
                          {item.group}
                        </span>
                        {item.shortcut && (
                          <span
                            className={`hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono border ${
                              active
                                ? "border-white/30 bg-white/15 text-white"
                                : "border-slate-200 dark:border-white/15 text-slate-400"
                            }`}
                          >
                            {item.shortcut}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div className="px-4 py-2 border-t border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#070916]/60 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-[#A7AEC4]">
              <div className="flex items-center gap-3">
                <span>↑↓ Move</span>
                <span>↵ Open</span>
                <span>ESC Close</span>
              </div>
              <span>Saad Command Center</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

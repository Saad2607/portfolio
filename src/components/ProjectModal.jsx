import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaGithub, FaExternalLinkAlt, FaCheckCircle, FaLayerGroup, FaLightbulb, FaCogs } from "react-icons/fa";

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="relative w-full max-w-3xl max-h-[88dvh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0D1020] border border-slate-200 dark:border-white/15 shadow-2xl p-5 sm:p-8 text-left z-10 text-slate-900 dark:text-white"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#121629] dark:hover:bg-[#1b213d] text-slate-700 dark:text-white border border-slate-200 dark:border-white/10 transition z-20"
            >
              <FaTimes className="text-sm" />
            </button>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3 pr-10">
              <span className="section-badge text-[11px]">{project.category}</span>
              {project.badge && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-500 border border-emerald-500/25">
                  {project.badge}
                </span>
              )}
              {project.year && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-[#121629] text-slate-500 dark:text-[#A7AEC4] border border-slate-200 dark:border-white/10">
                  {project.year}
                </span>
              )}
            </div>

            {/* Title & Subtitle */}
            <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-display font-bold mb-1 pr-8">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-sm font-medium text-[#853BFF] dark:text-[#A78BFA] mb-5">
                {project.subtitle}
              </p>
            )}

            {/* Real Screenshot Preview */}
            {project.image && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 mb-6 bg-[#070916]">
                <img
                  src={project.image}
                  alt={`${project.title} live Vercel deployment screenshot`}
                  className="w-full max-h-72 object-cover object-top"
                />
              </div>
            )}

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#A7AEC4] leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Problem Solved */}
            {project.problemSolved && (
              <div className="mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-[#121629] border border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#853BFF] mb-1.5 font-semibold">
                  <FaLightbulb />
                  <span>Problem Solved</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {project.problemSolved}
                </p>
              </div>
            )}

            {/* Key Implemented Features */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="mb-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-[#A7AEC4] font-semibold">
                  <FaLayerGroup className="text-[#258BFF]" />
                  <span>Implemented Features</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-[#121629] border border-slate-200/80 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200"
                    >
                      <FaCheckCircle className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Architecture */}
            {project.architecture && (
              <div className="mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-[#121629] border border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#258BFF] mb-1.5 font-semibold">
                  <FaCogs />
                  <span>System Architecture</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A7AEC4] leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            )}

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#121629] text-slate-700 dark:text-white border border-slate-200 dark:border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Footer Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-800 dark:text-white btn-glass-outline"
              >
                <FaGithub />
                <span>View Public Repository</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white btn-gradient-primary"
                >
                  <FaExternalLinkAlt className="text-xs" />
                  <span>Open Live Vercel App</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;

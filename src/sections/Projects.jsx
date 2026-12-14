import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCodeBranch } from "react-icons/fa";
import { FiArrowRight, FiBriefcase, FiFolder } from "react-icons/fi";
import TiltGlowCard from "../components/TiltGlowCard";
import { projectsData, projectCategories } from "../data/projectsData";

const ProjectCardVisual = ({ project }) => {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D1020] border-b border-slate-200/60 dark:border-white/10">
        <img
          src={project.image}
          alt={`${project.title} preview screenshot`}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121629]/75 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
        {project.liveUrl ? (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-[#070916]/85 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
            ● Live
          </span>
        ) : (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-[#070916]/85 backdrop-blur-md text-[#A7AEC4] border border-white/15">
            GitHub Repo
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#0D1020] via-[#121629] to-[#070916] border-b border-slate-200/60 dark:border-white/10 p-4 flex flex-col justify-between text-left">
      <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 bg-[#853BFF]/20 blur-2xl rounded-full" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 w-32 h-32 bg-[#258BFF]/15 blur-2xl rounded-full" />

      <div className="flex items-center justify-between gap-2 relative z-10">
        <div className="w-8 h-8 rounded-lg bg-[#853BFF]/15 border border-[#853BFF]/30 flex items-center justify-center text-[#A78BFA]">
          <FiFolder className="w-4 h-4" />
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-[#070916]/80 text-[#A7AEC4] border border-white/15">
          GitHub Repo
        </span>
      </div>

      <div className="relative z-10 space-y-1">
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#853BFF]">
          <FaCodeBranch className="w-3 h-3 shrink-0" />
          <span className="truncate">Saad2607/{project.repoName}</span>
        </div>
        <div className="text-xs text-[#A7AEC4] line-clamp-1 font-medium">
          {project.subtitle}
        </div>
      </div>
    </div>
  );
};

const ProjectCardItem = ({ project, idx, onSelectProject }) => (
  <motion.article
    layout
    initial={{ y: 16 }}
    whileInView={{ y: 0 }}
    viewport={{ once: true, amount: 0.05 }}
    transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
    className="h-full border-beam-wrap rounded-2xl"
  >
    {/* Rotating Laser Border Beam on Hover */}
    <div aria-hidden="true" className="border-beam-ring z-30">
      <div className="border-beam-spinner" />
    </div>

    <TiltGlowCard
      maxTilt={4}
      glowColor="rgba(133, 59, 255, 0.16)"
      className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-[#853BFF]/55 transition-colors duration-300 text-left h-full"
    >
    <div>
      <div
        onClick={() => onSelectProject(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelectProject(project);
          }
        }}
        aria-label={`Inspect ${project.title} details`}
        className="cursor-pointer"
      >
        <ProjectCardVisual project={project} />
      </div>

      <div className="p-5 pb-3 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <h3
            onClick={() => onSelectProject(project)}
            className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white group-hover:text-[#853BFF] dark:group-hover:text-[#A78BFA] transition-colors cursor-pointer leading-snug"
          >
            {project.title}
          </h3>

          <button
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`Open ${project.title} details`}
            className="w-8 h-8 rounded-full border border-slate-300 dark:border-white/15 flex items-center justify-center text-slate-600 dark:text-white shrink-0 group-hover:bg-gradient-to-r group-hover:from-[#853BFF] group-hover:to-[#258BFF] group-hover:border-transparent group-hover:text-white transition-all duration-200"
          >
            <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-[#A7AEC4] leading-relaxed line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200 dark:bg-[#0D1020] dark:text-[#A7AEC4] dark:border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Footer Actions: GitHub always shown; Live Demo ONLY if hosted on Vercel */}
    <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold text-slate-800 dark:text-white btn-glass-outline"
      >
        <FaGithub className="w-3.5 h-3.5" />
        <span>GitHub</span>
      </a>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold text-white btn-gradient-primary"
        >
          <span>Live Demo</span>
          <FaExternalLinkAlt className="w-2.5 h-2.5" />
        </a>
      )}
    </div>
    </TiltGlowCard>
  </motion.article>
);

export default function Projects({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 4);
  const otherPublicProjects = projectsData.filter((p) => !p.featured);

  const filteredOtherProjects =
    selectedCategory === "All"
      ? otherPublicProjects
      : otherPublicProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Featured Projects (Top 4 Vercel-Deployed Showcase Row) */}
        <div className="space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5 text-left">
              <div className="section-badge">
                <FiBriefcase className="w-3.5 h-3.5 text-[#853BFF]" />
                <span>My Work</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
                Featured Projects
              </h2>
            </div>

            <a
              href="#more-projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("more-projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#853BFF] dark:text-[#A7AEC4] dark:hover:text-white transition-colors group self-start sm:self-end"
            >
              <span>All Public Repositories ({projectsData.length})</span>
              <FiArrowRight className="w-4 h-4 text-[#853BFF] group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProjects.map((project, idx) => (
              <ProjectCardItem
                key={project.id}
                project={project}
                idx={idx}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </div>

        {/* More Public GitHub Repositories (Other Public Projects) */}
        <div id="more-projects" className="space-y-6 pt-4 border-t border-slate-200/70 dark:border-white/10 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                More Public GitHub Projects
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A7AEC4] mt-0.5">
                Additional public repositories from github.com/Saad2607 (only Vercel-hosted apps include a Live Demo link).
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {projectCategories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      isActive
                        ? "btn-gradient-primary text-white"
                        : "surface-card text-slate-700 dark:text-[#A7AEC4] hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredOtherProjects.map((project, idx) => (
                <ProjectCardItem
                  key={project.id}
                  project={project}
                  idx={idx}
                  onSelectProject={onSelectProject}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaStar, FaExternalLinkAlt, FaCheckCircle, FaBookOpen } from "react-icons/fa";
import { FiClock, FiGitCommit, FiSmartphone } from "react-icons/fi";
import { workExperience } from "../data/experienceData";
import { verifiedGitHubData } from "../data/githubData";
import { personalInfo } from "../data/personalInfo";

const getLevelClass = (level) => {
  switch (level) {
    case 4:
      return "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]";
    case 3:
      return "bg-emerald-500/85";
    case 2:
      return "bg-emerald-600/70";
    case 1:
      return "bg-emerald-800/75";
    default:
      return "bg-slate-200 dark:bg-white/[0.06]";
  }
};

export default function ExperienceGitHub() {
  const [githubStats, setGithubStats] = useState(verifiedGitHubData);
  const [hoveredDay, setHoveredDay] = useState(null);
  const intern = workExperience[0];

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && data.username && Array.isArray(data.contributions) && data.contributions.length > 0) {
          setGithubStats(data);
        }
      })
      .catch(() => {
        // Fallback smoothly to verified snapshot in local Vite dev
      });
    return () => {
      active = false;
    };
  }, []);

  // Organize 366 contribution days into weekly columns (7 rows per column)
  const weeks = [];
  const days = githubStats.contributions || [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  const displayWeeks = weeks.slice(-26); // Last 6 months cleanly fits panel width

  return (
    <section id="experience" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT COLUMN — EXPERIENCE & TIMELINE (Tenup Software) */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 min-w-0 surface-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-left relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -top-20 -left-20 w-56 h-56 bg-[#853BFF]/15 blur-[90px] rounded-full" />

            <div className="space-y-6 relative z-10">
              <div className="space-y-2">
                <div className="section-badge">
                  <FiClock className="w-3.5 h-3.5 text-[#853BFF]" />
                  <span>My Journey</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
                  Experience &amp; Timeline
                </h2>
              </div>

              {/* Timeline Layout with Animated Data Pulse */}
              {intern && (
                <div className="relative pl-6 border-l-2 border-[#853BFF]/35 space-y-5">
                  {/* Traveling Energy Pulse on Timeline Line */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2px] top-0 w-[2px] h-14 bg-gradient-to-b from-transparent via-[#258BFF] to-[#853BFF] timeline-pulse pointer-events-none"
                  />
                  {/* Glowing Timeline Dot */}
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-gradient-to-r from-[#853BFF] to-[#258BFF] shadow-[0_0_12px_rgba(133,59,255,0.85)]" />

                  <div className="surface-card rounded-2xl p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#853BFF]/20 to-[#258BFF]/20 border border-[#853BFF]/40 flex items-center justify-center text-[#853BFF] dark:text-white shrink-0">
                          <FiSmartphone className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white leading-tight">
                            {intern.role}
                          </h3>
                          <p className="text-xs sm:text-sm font-semibold text-[#853BFF] dark:text-[#A78BFA]">
                            {intern.company}
                          </p>
                        </div>
                      </div>

                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#853BFF]/15 text-[#853BFF] dark:text-white border border-[#853BFF]/30">
                        {intern.duration}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A7AEC4] leading-relaxed">
                      {intern.summary}
                    </p>

                    {/* Projects Worked On */}
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#A7AEC4]">
                        Projects Worked On
                      </div>
                      <div className="space-y-1.5">
                        {intern.projectsWorkedOn.map((proj) => (
                          <div key={proj} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                            <FaCheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>{proj}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies: Flutter & Firebase */}
                    <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap gap-2">
                      {intern.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200 dark:bg-[#0D1020] dark:text-white dark:border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* RIGHT COLUMN — GITHUB ACTIVITY */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-7 min-w-0 surface-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-left relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -bottom-20 -right-20 w-56 h-56 bg-[#258BFF]/15 blur-[90px] rounded-full" />

            <div className="space-y-5 relative z-10">
              {/* Top Header + Stats */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="section-badge">
                    <FaGithub className="w-3.5 h-3.5 text-[#258BFF]" />
                    <span>GitHub Activity</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
                    My Coding Journey
                  </h2>
                </div>

                {/* Verified GitHub Statistics */}
                <div className="grid grid-cols-3 gap-4 text-left sm:text-right">
                  <div>
                    <div className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
                      {githubStats.totalContributions}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#A7AEC4]">
                      Contributions
                    </div>
                  </div>
                  <div>
                    <div className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
                      {githubStats.publicRepos}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#A7AEC4]">
                      Repositories
                    </div>
                  </div>
                  <div>
                    <div className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
                      {githubStats.followers}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#A7AEC4]">
                      Followers
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Row + Contribution Heatmap */}
              <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center gap-5">
                {/* Profile Card */}
                <div className="flex items-center gap-3.5 shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#070916] border border-white/15 flex items-center justify-center text-white shadow-md">
                    <FaGithub className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <div>
                      <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-none">
                        {githubStats.username}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-[#A7AEC4] mt-1">
                        {personalInfo.name}
                      </div>
                    </div>
                    <a
                      href={personalInfo.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold text-white btn-gradient-primary"
                    >
                      <span>Follow</span>
                      <FaExternalLinkAlt className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>

                {/* Real GitHub Contribution Heatmap Grid */}
                <div className="w-full min-w-0 overflow-x-auto pb-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-500 dark:text-[#A7AEC4] mb-2">
                    <span className="flex items-center gap-1.5 min-h-[16px]">
                      <FiGitCommit className="text-emerald-400 shrink-0" />
                      {hoveredDay ? (
                        <span className="text-emerald-400 font-semibold">
                          {hoveredDay.date} • Intensity Level {hoveredDay.level}/4
                        </span>
                      ) : (
                        <span>Last 6 Months Verified Activity (Hover squares)</span>
                      )}
                    </span>
                    <div className="flex items-center gap-1">
                      <span>Less</span>
                      {[0, 1, 2, 3, 4].map((lvl) => (
                        <span key={lvl} className={`w-2.5 h-2.5 rounded-[2px] ${getLevelClass(lvl)}`} />
                      ))}
                      <span>More</span>
                    </div>
                  </div>
                  <div
                    className="inline-flex gap-1 min-w-max"
                    onMouseLeave={() => setHoveredDay(null)}
                  >
                    {displayWeeks.map((week, wIdx) => (
                      <motion.div
                        key={wIdx}
                        initial={{ scaleY: 0.7 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.25, delay: wIdx * 0.015 }}
                        className="flex flex-col gap-1 origin-bottom"
                      >
                        {week.map((day) => (
                          <div
                            key={day.date}
                            onMouseEnter={() => setHoveredDay(day)}
                            title={`${day.date} — Activity level ${day.level}`}
                            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] transition-transform hover:scale-125 cursor-crosshair ${getLevelClass(
                              day.level
                            )}`}
                          />
                        ))}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Selected Public Repositories */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#A7AEC4]">
                  Selected Public Repositories
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(githubStats.selectedRepos || []).slice(0, 4).map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface-card rounded-xl p-3 flex items-center justify-between gap-2 hover:border-[#853BFF]/50 transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-white group-hover:text-[#853BFF] dark:group-hover:text-[#A78BFA] truncate">
                          <FaBookOpen className="w-3 h-3 text-[#853BFF] shrink-0" />
                          <span className="truncate">{repo.name}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-[#A7AEC4] truncate mt-0.5">
                          {repo.language}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] font-mono text-amber-400 shrink-0">
                        <FaStar className="w-3 h-3" />
                        <span>{repo.stars}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

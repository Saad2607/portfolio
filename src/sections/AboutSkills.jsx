import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaAndroid,
  FaGitAlt,
  FaGithub,
  FaCss3Alt,
  FaBriefcase,
  FaCode,
  FaGraduationCap
} from "react-icons/fa";
import {
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiMui,
  SiRedux,
  SiReactquery,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiFirebase,
  SiFlutter,
  SiPostman,
  SiCloudinary,
  SiVercel,
  SiRender
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { FiArrowRight, FiUser, FiCode } from "react-icons/fi";
import profileImg from "../assets/profile.jpeg";
import TiltGlowCard from "../components/TiltGlowCard";
import { personalInfo } from "../data/personalInfo";
import { skillCategories, skillsData } from "../data/skillsData";
import { projectsData } from "../data/projectsData";

const iconMap = {
  FaReact,
  FaNodeJs,
  FaAndroid,
  FaGitAlt,
  FaGithub,
  SiJavascript,
  SiHtml5,
  SiCss3: FaCss3Alt,
  SiTailwindcss,
  SiMui,
  SiRedux,
  SiReactquery,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiFirebase,
  SiFlutter,
  SiPostman,
  SiCloudinary,
  SiVercel,
  SiRender,
  TbApi
};

export default function AboutSkills() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  const verifiedProjectCount = projectsData.length;

  return (
    <section id="about" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface-panel rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
          
          {/* Subtle Ambient Purple/Blue Internal Glow */}
          <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-[#853BFF]/10 blur-[100px] rounded-full" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 bg-[#258BFF]/10 blur-[100px] rounded-full" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative z-10">
            
            {/* LEFT SIDE — ABOUT ME */}
            <motion.div
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 min-w-0 flex flex-col sm:flex-row gap-6 items-center sm:items-start text-left"
            >
              {/* Tilted Glowing 3D Profile Portrait Card */}
              <div className="shrink-0 w-44 sm:w-52">
                <TiltGlowCard maxTilt={8} glowColor="rgba(133, 59, 255, 0.28)" className="group">
                  <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-[#853BFF] to-[#258BFF] opacity-45 blur-md group-hover:opacity-75 transition-opacity" />
                  <div className="relative rounded-2xl overflow-hidden bg-[#0D1020] border border-white/15 aspect-[4/5] -rotate-2 group-hover:rotate-0 transition-transform duration-300 shadow-2xl">
                    <img
                      src={profileImg}
                      alt={personalInfo.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top scale-105 group-hover:scale-100 transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070916]/95 via-[#070916]/50 to-transparent" />
                    <div className="absolute inset-x-0 bottom-2.5 px-3 text-center">
                      <span className="text-[11px] font-semibold text-white tracking-wide drop-shadow">
                        {personalInfo.name}
                      </span>
                    </div>
                  </div>
                </TiltGlowCard>
              </div>

              {/* Bio & Verified Stat Cards */}
              <div className="flex-1 min-w-0 w-full space-y-4">
                <div className="section-badge">
                  <FiUser className="w-3.5 h-3.5 text-[#853BFF]" />
                  <span>About Me</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                  {personalInfo.aboutHeading}
                </h2>

                <p className="text-sm text-slate-600 dark:text-[#A7AEC4] leading-relaxed">
                  {personalInfo.aboutIntro}
                </p>

                {/* 3 Verified Stat Cards */}
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  <div className="surface-card rounded-xl p-3 text-left">
                    <div className="flex items-center gap-1.5 text-[#853BFF] mb-1">
                      <FaCode className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {verifiedProjectCount}+
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#A7AEC4] leading-tight">
                      Public Projects
                    </div>
                  </div>

                  <div className="surface-card rounded-xl p-3 text-left">
                    <div className="flex items-center gap-1.5 text-[#258BFF] mb-1">
                      <FaBriefcase className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        3 Mo
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#A7AEC4] leading-tight">
                      Internship
                    </div>
                  </div>

                  <div className="surface-card rounded-xl p-3 text-left">
                    <div className="flex items-center gap-1.5 text-[#853BFF] mb-1">
                      <FaGraduationCap className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        Always
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#A7AEC4] leading-tight">
                      Learning
                    </div>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href="#experience"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white btn-gradient-primary active:scale-95 group"
                  >
                    <span>Learn More</span>
                    <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* RIGHT SIDE — MY SKILLS */}
            <motion.div
              id="skills"
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="lg:col-span-6 min-w-0 space-y-4 text-left scroll-mt-24"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-2">
                  <div className="section-badge">
                    <FiCode className="w-3.5 h-3.5 text-[#258BFF]" />
                    <span>My Skills</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
                    Technologies I Work With
                  </h2>
                </div>

                {/* Decorative </> Code Tag matching reference image */}
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block font-mono text-3xl font-bold text-[#853BFF]/30 select-none"
                >
                  &lt;/&gt;
                </span>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pb-1">
                {skillCategories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-[#853BFF] to-[#258BFF] text-white shadow-sm"
                          : "bg-slate-200/70 text-slate-700 hover:bg-slate-300/80 dark:bg-[#070916]/70 dark:text-[#A7AEC4] dark:hover:text-white border border-slate-300/60 dark:border-white/10"
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>

              {/* Technology Cards Grid with Spring Layout Morphing */}
              <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-5 gap-2.5">
                <AnimatePresence mode="popLayout">
                  {filteredSkills.map((skill, idx) => {
                    const IconComp = iconMap[skill.icon] || FaCode;
                    return (
                      <motion.div
                        key={skill.name}
                        layout
                        initial={{ scale: 0.9, opacity: 0.4 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.85, opacity: 0 }}
                        whileHover={{ y: -4, scale: 1.04 }}
                        transition={{ duration: 0.22, delay: Math.min(idx * 0.015, 0.2) }}
                        className="surface-card rounded-xl p-3 flex flex-col items-center justify-center text-center gap-2 hover:border-[#853BFF]/55 hover:shadow-[0_8px_24px_-6px_rgba(133,59,255,0.35)] transition-all group"
                      >
                        <IconComp
                          className="w-6 h-6 transition-transform duration-200 group-hover:scale-110"
                          style={{
                            color:
                              skill.color === "#FFFFFF"
                                ? undefined
                                : skill.color
                          }}
                        />
                        <span className="text-[11px] font-medium text-slate-700 dark:text-slate-200 leading-tight line-clamp-1">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

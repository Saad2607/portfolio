import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaEnvelope, FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { FiArrowRight, FiMail, FiChevronDown } from "react-icons/fi";
import heroWorkspaceImg from "../assets/hero-workspace.jpg";
import TiltGlowCard from "../components/TiltGlowCard";
import { personalInfo } from "../data/personalInfo";

const buildingItems = [
  "Scalable MERN Systems ✨",
  "Electron Desktop Sync ⚡",
  "Secure JWT & REST APIs 🔐"
];

export default function Hero() {
  const [buildIdx, setBuildIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBuildIdx((prev) => (prev + 1) % buildingItems.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Subtle Ambient Background Lighting */}
      <div className="pointer-events-none absolute top-0 right-0 w-[480px] h-[480px] bg-[#853BFF]/15 blur-[140px] rounded-full -z-10" />
      <div className="pointer-events-none absolute top-24 left-0 w-[340px] h-[340px] bg-[#258BFF]/10 blur-[130px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* Left Column: Intro, Heading, CTA Buttons, Social Icons */}
          <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6 text-left z-10">
            
            {/* Welcome Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="section-badge"
            >
              <motion.span
                aria-hidden="true"
                animate={{ rotate: [0, 18, -10, 18, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 3 }}
                className="inline-block origin-bottom-right"
              >
                👋
              </motion.span>
              <span>{personalInfo.status}</span>
            </motion.div>

            {/* Main Hero Heading */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="space-y-2"
            >
              <h1 className="text-3xl sm:text-5xl xl:text-[54px] font-display font-extrabold tracking-tight leading-[1.12] text-slate-900 dark:text-white break-words">
                Hi, I&apos;m{" "}
                <span className="text-gradient-brand">{personalInfo.shortName}</span>
                <br />
                Full-Stack{" "}
                <span className="text-gradient-brand">Developer</span>
              </h1>
            </motion.div>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-[#A7AEC4] leading-relaxed max-w-xl"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Primary & Secondary Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white btn-gradient-primary active:scale-95 group"
              >
                <span>View My Projects</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold text-slate-800 dark:text-white btn-glass-outline active:scale-95"
              >
                <span>Contact Me</span>
                <FiMail className="w-4 h-4 text-[#853BFF] dark:text-[#A7AEC4]" />
              </button>
            </motion.div>

            {/* Actual Configured Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="flex items-center gap-3 pt-1"
            >
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-xl surface-card flex items-center justify-center text-slate-700 hover:text-[#853BFF] dark:text-[#A7AEC4] dark:hover:text-white hover:border-[#853BFF]/50 transition-all hover:-translate-y-1"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-xl surface-card flex items-center justify-center text-slate-700 hover:text-[#258BFF] dark:text-[#A7AEC4] dark:hover:text-[#258BFF] hover:border-[#258BFF]/50 transition-all hover:-translate-y-1"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.social.email}
                aria-label="Send Email"
                className="w-10 h-10 rounded-xl surface-card flex items-center justify-center text-slate-700 hover:text-[#853BFF] dark:text-[#A7AEC4] dark:hover:text-white hover:border-[#853BFF]/50 transition-all hover:-translate-y-1"
              >
                <FaEnvelope className="w-4 h-4" />
              </a>
            </motion.div>

          </div>

          {/* Right Column: Interactive 3D Spatial Workspace + Floating Orbits */}
          <div className="lg:col-span-6 min-w-0 relative flex items-center justify-center">
            {/* Breathing Radial Purple Glow */}
            <motion.div
              animate={{ scale: [1, 1.07, 1], opacity: [0.65, 0.9, 0.65] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#853BFF]/30 via-[#258BFF]/20 to-transparent blur-3xl -z-10"
            />

            <div className="relative w-full max-w-[560px] mx-auto px-2 sm:px-0">
              
              {/* Stylized Script Tagline Top Right */}
              <div className="hidden sm:block absolute -top-2 right-4 z-30 font-script text-2xl sm:text-3xl text-slate-700 dark:text-slate-200/95 tracking-wide select-none -rotate-3 drop-shadow">
                Build. Innovate. Grow.
              </div>

              {/* 3D Perspective Tilting Workspace Visual */}
              <TiltGlowCard maxTilt={5} glowColor="rgba(133, 59, 255, 0.2)" className="rounded-3xl">
                <div
                  className="relative rounded-3xl overflow-hidden"
                  style={{
                    WebkitMaskImage: "radial-gradient(ellipse 88% 84% at 50% 48%, #000 62%, transparent 100%)",
                    maskImage: "radial-gradient(ellipse 88% 84% at 50% 48%, #000 62%, transparent 100%)"
                  }}
                >
                  <img
                    src={heroWorkspaceImg}
                    alt="Full-stack developer workspace with dual code editor monitors and glowing purple halo"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </TiltGlowCard>

              {/* Floating React Icon with Orbital Spin */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.15 }}
                className="absolute top-6 sm:top-10 left-3 sm:left-0 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#121629]/95 backdrop-blur-md border border-[#61DAFB]/40 shadow-lg shadow-[#61DAFB]/20 flex items-center justify-center"
                title="React.js"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                >
                  <FaReact className="w-5 h-5 sm:w-6 sm:h-6 text-[#61DAFB]" />
                </motion.div>
              </motion.div>

              {/* Floating Node.js Icon */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                whileHover={{ scale: 1.15 }}
                className="absolute top-1/3 right-3 sm:right-0 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#121629]/95 backdrop-blur-md border border-[#68A063]/40 shadow-lg shadow-[#68A063]/20 flex items-center justify-center"
                title="Node.js"
              >
                <FaNodeJs className="w-5 h-5 sm:w-6 sm:h-6 text-[#68A063]" />
              </motion.div>

              {/* Floating MongoDB Icon */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                whileHover={{ scale: 1.15 }}
                className="hidden sm:flex absolute bottom-24 right-4 z-30 w-10 h-10 rounded-xl bg-[#121629]/95 backdrop-blur-md border border-[#47A248]/40 shadow-lg shadow-[#47A248]/20 items-center justify-center"
                title="MongoDB"
              >
                <SiMongodb className="w-5 h-5 text-[#47A248]" />
              </motion.div>

              {/* Live Cycling "Currently building..." Glass Card */}
              <div className="absolute bottom-1 sm:bottom-3 right-3 sm:right-1 z-30 px-3.5 py-2.5 rounded-2xl bg-[#121629]/95 backdrop-blur-xl border border-white/15 shadow-2xl text-left min-w-[205px]">
                <div className="flex items-center gap-2 text-[11px] text-[#A7AEC4] font-medium">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span>Currently building...</span>
                </div>
                <div className="h-5 overflow-hidden mt-0.5 flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={buildingItems[buildIdx]}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-1.5 text-xs font-semibold text-white whitespace-nowrap"
                    >
                      <span className="text-[#853BFF]">•</span>
                      <span>{buildingItems[buildIdx]}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Center Scroll Down Indicator */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to About section"
            className="w-9 h-9 rounded-full btn-glass-outline flex items-center justify-center text-slate-600 dark:text-[#A7AEC4] hover:text-[#853BFF] dark:hover:text-white animate-bounce"
          >
            <FiChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* Continuous Engineering Capabilities Marquee Strip */}
        <div className="mt-10 sm:mt-12 relative overflow-hidden py-3 border-y border-slate-200/70 dark:border-white/10">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-50 dark:from-[#070916] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-50 dark:from-[#070916] to-transparent z-10" />
          <div className="marquee-track items-center gap-8 text-xs sm:text-sm font-mono text-slate-600 dark:text-[#A7AEC4]">
            {[
              "MERN Full-Stack Architecture",
              "JWT & Role-Based Security",
              "Electron Desktop Sync",
              "React 19 & Tailwind UI",
              "Flutter & Firebase Apps",
              "Cloudinary Asset Pipelines",
              "MERN Full-Stack Architecture",
              "JWT & Role-Based Security",
              "Electron Desktop Sync",
              "React 19 & Tailwind UI",
              "Flutter & Firebase Apps",
              "Cloudinary Asset Pipelines"
            ].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap">
                <span className="text-[#853BFF]">✦</span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

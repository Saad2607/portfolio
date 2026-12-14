import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedinIn, FaGithub, FaCheck, FaCopy } from "react-icons/fa";
import { FiMail, FiClock } from "react-icons/fi";
import { personalInfo } from "../data/personalInfo";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState(() =>
    new Date().toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit"
    })
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setIstTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit"
        })
      );
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface-panel rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
          
          {/* Subtle Background Glow */}
          <div className="pointer-events-none absolute -bottom-24 left-1/3 w-72 h-72 bg-[#853BFF]/15 blur-[110px] rounded-full" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-x-10 lg:gap-y-6 items-start relative z-10">
            
            {/* 1. INTRO HEADER (Top-left on desktop, Top on mobile) */}
            <motion.div
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4 }}
              className="order-1 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1 min-w-0 space-y-5 text-left relative self-end"
            >
              <div className="flex flex-wrap items-center gap-2">
                <div className="section-badge">
                  <FiMail className="w-3.5 h-3.5 text-[#853BFF]" />
                  <span>Get In Touch</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-500 border border-emerald-500/25">
                  <FiClock className="w-3 h-3" />
                  <span>India • {istTime} IST</span>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white">
                  Let&apos;s Work Together
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-[#A7AEC4] max-w-md leading-relaxed">
                  Have a project in mind or just want to say hi? Feel free to reach out!
                </p>
              </div>

              {/* Subtle Animated Paper-Plane Illustration */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -8, 0], x: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden lg:block absolute -top-2 -right-4 pointer-events-none"
              >
                <svg
                  width="92"
                  height="74"
                  viewBox="0 0 92 74"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-[0_10px_24px_rgba(133,59,255,0.45)]"
                >
                  <path d="M89 3L3 33L33 45L89 3Z" fill="url(#planeGrad1)" />
                  <path d="M89 3L33 45L45 71L89 3Z" fill="url(#planeGrad2)" />
                  <path d="M33 45L45 71L54 53L33 45Z" fill="#4C1D95" />
                  <defs>
                    <linearGradient id="planeGrad1" x1="3" y1="3" x2="89" y2="45" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#853BFF" />
                      <stop offset="1" stopColor="#258BFF" />
                    </linearGradient>
                    <linearGradient id="planeGrad2" x1="33" y1="3" x2="89" y2="71" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#6D28D9" />
                      <stop offset="1" stopColor="#1D4ED8" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            </motion.div>

            {/* 2. CONTACT FORM (Right column spanning 2 rows on desktop, Middle above links on mobile) */}
            <motion.div
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="order-2 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 min-w-0 lg:self-center"
            >
              <ContactForm />
            </motion.div>

            {/* 3. EMAIL, LINKEDIN & GITHUB LINKS (Bottom-left on desktop, Below form on mobile) */}
            <motion.div
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="order-3 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 min-w-0 space-y-3 text-left self-start"
            >
              <div className="surface-card rounded-xl px-4 py-3 flex items-center justify-between gap-2">
                <a
                  href={personalInfo.social.email}
                  className="flex-1 min-w-0 flex items-center gap-3 text-sm text-slate-800 dark:text-slate-200 hover:text-[#853BFF] dark:hover:text-white transition truncate"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#853BFF]/15 text-[#853BFF] flex items-center justify-center shrink-0">
                    <FaEnvelope className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate font-medium">{personalInfo.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#0D1020] text-slate-600 dark:text-[#A7AEC4] hover:text-white border border-slate-200 dark:border-white/10 flex items-center gap-1 shrink-0"
                >
                  {copied ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:flex-1 sm:min-w-[150px] surface-card rounded-xl px-4 py-3 flex items-center gap-3 text-sm text-slate-800 dark:text-slate-200 hover:border-[#258BFF]/50 transition"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#258BFF]/15 text-[#258BFF] flex items-center justify-center shrink-0">
                    <FaLinkedinIn className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate font-medium">LinkedIn</span>
                </a>

                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:flex-1 sm:min-w-[150px] surface-card rounded-xl px-4 py-3 flex items-center gap-3 text-sm text-slate-800 dark:text-slate-200 hover:border-[#853BFF]/50 transition"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#853BFF]/15 text-[#853BFF] dark:text-white flex items-center justify-center shrink-0">
                    <FaGithub className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate font-medium">GitHub</span>
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

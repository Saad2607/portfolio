import { FaGithub, FaLinkedinIn, FaEnvelope, FaHeart } from "react-icons/fa";
import { personalInfo } from "../data/personalInfo";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" }
];

export default function Footer() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="w-full mt-8 border-t border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#070916]/90 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Left: Logo + Saad + Full-Stack Developer */}
        <a
          href="#home"
          onClick={(e) => scrollTo(e, "#home")}
          className="flex items-center gap-3 text-left group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#853BFF] to-[#258BFF] flex items-center justify-center text-white font-display font-extrabold text-base shadow-md shadow-[#853BFF]/25">
            S
          </div>
          <div>
            <div className="text-base font-display font-bold text-slate-900 dark:text-white leading-tight group-hover:text-[#853BFF] transition-colors">
              {personalInfo.shortName}
            </div>
            <div className="text-xs text-slate-500 dark:text-[#A7AEC4]">
              {personalInfo.title}
            </div>
          </div>
        </a>

        {/* Center: Navigation Links + Social Icons */}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="text-xs sm:text-sm text-slate-600 hover:text-slate-900 dark:text-[#A7AEC4] dark:hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 pl-2 border-l border-slate-300 dark:border-white/15">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-8 h-8 rounded-lg surface-card flex items-center justify-center text-slate-600 hover:text-[#853BFF] dark:text-[#A7AEC4] dark:hover:text-white transition"
            >
              <FaGithub className="w-3.5 h-3.5" />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-8 h-8 rounded-lg surface-card flex items-center justify-center text-slate-600 hover:text-[#258BFF] dark:text-[#A7AEC4] dark:hover:text-[#258BFF] transition"
            >
              <FaLinkedinIn className="w-3.5 h-3.5" />
            </a>
            <a
              href={personalInfo.social.email}
              aria-label="Email Saad"
              className="w-8 h-8 rounded-lg surface-card flex items-center justify-center text-slate-600 hover:text-[#853BFF] dark:text-[#A7AEC4] dark:hover:text-white transition"
            >
              <FaEnvelope className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right: Copyright + Built with React */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs text-slate-500 dark:text-[#A7AEC4]">
          <span>© {new Date().getFullYear()} {personalInfo.shortName}. All rights reserved.</span>
        </div>

      </div>
    </footer>
  );
}

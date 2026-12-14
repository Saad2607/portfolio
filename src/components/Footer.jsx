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
          className="self-start lg:self-auto flex items-center gap-3 text-left group"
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

        {/* Center: Clean 3x2 Mobile Nav Grid (unchanged horizontal row on lg+) + Social Icons */}
        <div className="w-full lg:w-auto flex flex-col lg:flex-row flex-wrap items-center justify-center gap-5 lg:gap-6">
          <nav
            aria-label="Footer Navigation"
            className="grid grid-cols-3 gap-y-2.5 gap-x-4 w-full max-w-xs text-center lg:flex lg:flex-wrap lg:w-auto lg:max-w-none lg:items-center lg:justify-center lg:gap-5"
          >
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="text-xs sm:text-sm text-slate-600 hover:text-slate-900 dark:text-[#A7AEC4] dark:hover:text-white transition-colors py-0.5"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-center gap-3 lg:gap-2.5 lg:pl-2 lg:border-l lg:border-slate-300 lg:dark:border-white/15">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-9 h-9 lg:w-8 lg:h-8 rounded-xl lg:rounded-lg surface-card flex items-center justify-center text-slate-600 hover:text-[#853BFF] dark:text-[#A7AEC4] dark:hover:text-white transition"
            >
              <FaGithub className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-9 h-9 lg:w-8 lg:h-8 rounded-xl lg:rounded-lg surface-card flex items-center justify-center text-slate-600 hover:text-[#258BFF] dark:text-[#A7AEC4] dark:hover:text-[#258BFF] transition"
            >
              <FaLinkedinIn className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
            </a>
            <a
              href={personalInfo.social.email}
              aria-label="Email Saad"
              className="w-9 h-9 lg:w-8 lg:h-8 rounded-xl lg:rounded-lg surface-card flex items-center justify-center text-slate-600 hover:text-[#853BFF] dark:text-[#A7AEC4] dark:hover:text-white transition"
            >
              <FaEnvelope className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
            </a>
          </div>
        </div>

        {/* Right: Copyright + Made with React */}
        <div className="w-full lg:w-auto pt-4 lg:pt-0 border-t border-slate-200/70 dark:border-white/10 lg:border-t-0 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs text-slate-500 dark:text-[#A7AEC4]">
          <span>© {new Date().getFullYear()} {personalInfo.shortName}. All rights reserved.</span>
        </div>

      </div>
    </footer>
  );
}

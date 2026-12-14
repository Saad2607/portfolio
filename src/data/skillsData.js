// Categorized technologies strictly backed by actual project & internship experience

export const skillCategories = [
  { id: "all", name: "All" },
  { id: "frontend", name: "Frontend" },
  { id: "backend", name: "Backend" },
  { id: "database", name: "Database" },
  { id: "mobile", name: "Mobile" },
  { id: "tools", name: "Tools & Platforms" }
];

export const skillsData = [
  // Frontend
  { name: "React.js", category: "frontend", icon: "FaReact", color: "#61DAFB", featured: true },
  { name: "JavaScript", category: "frontend", icon: "SiJavascript", color: "#F7DF1E", featured: true },
  { name: "HTML5", category: "frontend", icon: "SiHtml5", color: "#E34F26", featured: false },
  { name: "CSS3", category: "frontend", icon: "SiCss3", color: "#1572B6", featured: false },
  { name: "Tailwind CSS", category: "frontend", icon: "SiTailwindcss", color: "#38BDF8", featured: true },
  { name: "Material UI", category: "frontend", icon: "SiMui", color: "#007FFF", featured: false },
  { name: "Redux Toolkit", category: "frontend", icon: "SiRedux", color: "#764ABC", featured: false },
  { name: "React Query", category: "frontend", icon: "SiReactquery", color: "#FF4154", featured: false },

  // Backend
  { name: "Node.js", category: "backend", icon: "FaNodeJs", color: "#68A063", featured: true },
  { name: "Express.js", category: "backend", icon: "SiExpress", color: "#FFFFFF", featured: true },
  { name: "REST APIs", category: "backend", icon: "TbApi", color: "#853BFF", featured: false },
  { name: "JWT Auth", category: "backend", icon: "SiJsonwebtokens", color: "#258BFF", featured: false },

  // Database
  { name: "MongoDB", category: "database", icon: "SiMongodb", color: "#47A248", featured: true },
  { name: "MongoDB Atlas", category: "database", icon: "SiMongodb", color: "#00ED64", featured: false },
  { name: "Firebase", category: "database", icon: "SiFirebase", color: "#FFCA28", featured: true },

  // Mobile Development
  { name: "Flutter", category: "mobile", icon: "SiFlutter", color: "#42A5F5", featured: true },
  { name: "Android Dev", category: "mobile", icon: "FaAndroid", color: "#3DDC84", featured: false },

  // Tools and Platforms
  { name: "Git", category: "tools", icon: "FaGitAlt", color: "#F05032", featured: true },
  { name: "GitHub", category: "tools", icon: "FaGithub", color: "#FFFFFF", featured: true },
  { name: "Postman", category: "tools", icon: "SiPostman", color: "#FF6C37", featured: false },
  { name: "Cloudinary", category: "tools", icon: "SiCloudinary", color: "#3448C5", featured: false },
  { name: "Vercel", category: "tools", icon: "SiVercel", color: "#FFFFFF", featured: false },
  { name: "Render", category: "tools", icon: "SiRender", color: "#46E3B7", featured: false }
];

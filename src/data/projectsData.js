// Centralized verified public GitHub repository configuration for Saad2607.
// Strictly excluded: Private repositories, CBSE-Exam, Saad2607 profile repo, and this portfolio repo.
// Rule: liveUrl is ONLY set for projects with a verified Vercel deployment. Projects not hosted on Vercel have liveUrl: null (GitHub link only).

export const projectsData = [
  {
    id: "filebridge",
    title: "FileBridge",
    subtitle: "Personal Cloud & Desktop File Ecosystem",
    description:
      "Personal file storage & transfer ecosystem across web browsers and Electron desktop with automatic folder watching and secure sharing.",
    category: "Full Stack",
    repoName: "FileBridge",
    image: "/projects/filebridge.png",
    technologies: ["React", "Electron", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/Saad2607/FileBridge",
    liveUrl: "https://file-bridge-zeta.vercel.app",
    featured: true,
    year: "2026",
    badge: "Hosted on Vercel",
    problemSolved:
      "Bridged fragmented cloud drives and local desktop workflows into a unified JWT-authenticated file hub with background desktop folder watching, universal media previews, and UUID share links.",
    highlights: [
      "Desktop Folder Watcher with automatic background file synchronization",
      "Universal Media Preview supporting images, video/audio streaming, PDFs, and code",
      "Secure UUID download links with optional passwords and expiration timers",
      "Unified React 19 web client, Electron companion, Node/Express API, and MongoDB"
    ],
    architecture:
      "Node.js + Express REST API backed by MongoDB Atlas for metadata, Cloudinary CDN for asset storage, and synchronized React + Electron desktop clients."
  },
  {
    id: "ecommerce",
    title: "QuickKart E-Commerce",
    subtitle: "Full-Stack MERN Shopping Platform",
    description:
      "Modern shopping platform with luxury collections, Razorpay checkout, role-based admin hub, and last-mile delivery tracking.",
    category: "Full Stack",
    repoName: "E-Commerce",
    image: "/projects/quickkart.png",
    technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/Saad2607/E-Commerce",
    liveUrl: "https://quickkart-sigma.vercel.app/",
    featured: true,
    year: "2026",
    badge: "Hosted on Vercel",
    problemSolved:
      "Delivered a complete end-to-end e-commerce workflow combining fast category filtering, cryptographic 6-digit email OTP verification, Razorpay & COD payment flows, and delivery partner tracking.",
    highlights: [
      "Role-based Admin Dashboard for real-time product inventory and order analytics",
      "Cryptographic 6-digit email OTP verification & JWT session security",
      "Multi-channel checkout (Razorpay & COD) with automated PDF tax invoices",
      "Delivery Partner Logistics dashboard with doorstep OTP verification"
    ],
    architecture:
      "Decoupled MERN MVC backend with MongoDB aggregation pipelines, Cloudinary multi-image optimization, and modular React frontend."
  },
  {
    id: "pulse-point",
    title: "Pulse Point",
    subtitle: "Blood Bank & Donor Network",
    description:
      "Connecting hospitals, blood banks, and voluntary donors with real-time blood stock availability and emergency requisitions.",
    category: "Full Stack",
    repoName: "Blood-bank-management-system",
    image: "/projects/pulsepoint.png",
    technologies: ["MERN", "REST APIs", "JWT", "Tailwind CSS"],
    githubUrl: "https://github.com/Saad2607/Blood-bank-management-system",
    liveUrl: "https://pulse-point-sigma.vercel.app/",
    featured: true,
    year: "2026",
    badge: "Hosted on Vercel",
    problemSolved:
      "Eliminates critical coordination delays during blood emergencies through centralized blood unit availability lookup, hospital requisition workflows, and voluntary donor appointment scheduling.",
    highlights: [
      "Real-time blood group availability directory by component type and city",
      "Voluntary donor registration, eligibility guide, and donation history logs",
      "Hospital requisition dispatch portal with role-based access control",
      "Live unit metrics and verified blood bank coordination dashboard"
    ],
    architecture:
      "Express.js REST API secured with JWT tokens, MongoDB schemas linking blood banks, hospitals, and donors, and a responsive React 18 interface."
  },
  {
    id: "peoplepay360",
    title: "PeoplePay360",
    subtitle: "HR & Payroll Management Platform",
    description:
      "Enterprise MERN workforce platform unifying attendance tracking, formula-driven salary rules, 3-step payruns, and PDF payslips.",
    category: "Full Stack",
    repoName: "PeoplePay360-HR-Payroll",
    image: "/projects/peoplepay360.png",
    technologies: ["React 18", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/Saad2607/PeoplePay360-HR-Payroll",
    liveUrl: "https://people-pay360-hr-payroll-two.vercel.app",
    featured: true,
    year: "2026",
    badge: "Hosted on Vercel",
    problemSolved:
      "Replaces manual HR spreadsheets with a modular payroll engine featuring sequential formula-driven salary computation, biometric/geofenced attendance, validation audits, and downloadable vector PDF payslips.",
    highlights: [
      "Sequential formula-driven salary rule computation and tax deductions",
      "Biometric & geofenced attendance tracking with automated leave accounting",
      "3-step payrun execution workflow with pre-disbursement validation audits",
      "Multi-role RBAC portal (System Admin, HR Director, CFO, Employee Self-Service)"
    ],
    architecture:
      "Modular Express MVC architecture with MongoDB schemas for employee contracts, attendance logs, and audit-checked payruns paired with React 18."
  },
  {
    id: "secure-file-vault",
    title: "Secure File Vault",
    subtitle: "MERN Cloud File Storage App",
    description:
      "Cloud-based file storage platform featuring JWT authentication, file previews, favorites, trash recovery, and shareable links.",
    category: "Full Stack",
    repoName: "secure-file-vault",
    image: "/projects/securefilevault.png",
    technologies: ["React", "Node.js", "MongoDB", "JWT"],
    githubUrl: "https://github.com/Saad2607/secure-file-vault",
    liveUrl: "https://secure-file-vault-rouge.vercel.app",
    featured: false,
    year: "2026",
    badge: "Hosted on Vercel",
    problemSolved:
      "Built a clean Google Drive-inspired web vault enabling secure file upload/download, image and PDF previews, storage usage analytics, and shareable file links.",
    highlights: [
      "JWT-authenticated user accounts with avatar and profile management",
      "Upload, preview (images & PDFs), star favorites, and trash/restore workflows",
      "Shareable file links and visual storage capacity usage tracker",
      "Cloud storage asset handling backed by Express.js and MongoDB"
    ],
    architecture:
      "MERN web application with JWT middleware, secure file endpoints, and responsive cloud dashboard."
  },
  {
    id: "transit-ops",
    title: "TransitOps",
    subtitle: "Smart Transport Operations Platform",
    description:
      "MERN-stack fleet management platform for dispatch, asset tracking, compliance, maintenance, and fuel/expense logging in INR.",
    category: "Full Stack",
    repoName: "TransitOps-Smart-Transport-Operations-Platform",
    image: null,
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    githubUrl: "https://github.com/Saad2607/TransitOps-Smart-Transport-Operations-Platform",
    liveUrl: null,
    featured: false,
    year: "2026",
    badge: "GitHub Repository",
    problemSolved:
      "Streamlines fleet operations with role-based access for Fleet Managers, Drivers, Safety Officers, and Financial Analysts alongside INR expense tracking.",
    highlights: [
      "Fleet dispatch, vehicle & driver management, and live asset status tracking",
      "Maintenance scheduling, safety compliance logs, and fuel expense telemetry",
      "Role-based access control (RBAC) with JWT authentication",
      "Backend REST APIs paired with relational PostgreSQL persistence"
    ],
    architecture:
      "Modular Express REST backend with PostgreSQL schemas, RBAC middleware, and React management interface."
  },
  {
    id: "traveloop",
    title: "Traveloop",
    subtitle: "India-First Travel Planner",
    description:
      "Full-stack travel planning platform built for Odoo Hackathon with itinerary builder, budget charts, packing lists, and trip sharing.",
    category: "Web & POS",
    repoName: "Traveloop-odoo-hackathon",
    image: null,
    technologies: ["React", "JavaScript", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/Saad2607/Traveloop-odoo-hackathon",
    liveUrl: null,
    featured: false,
    year: "2026",
    badge: "GitHub Repository",
    problemSolved:
      "Simplifies multi-stop vacation planning for Indian travelers with INR budget charts, packing checklists, and read-only public itinerary links.",
    highlights: [
      "Custom itinerary builder with reorderable stops and activity timeline",
      "Interactive budget tracking charts and trip packing list management",
      "Public read-only shared itinerary pages via clean URL slugs",
      "User authentication with cover photo uploads and profile settings"
    ],
    architecture:
      "Full-stack React and Node.js travel platform with INR formatting and modular API routes."
  },
  {
    id: "odoo-cafe-pos",
    title: "Brivio Cafe POS",
    subtitle: "Odoo Cafe Point of Sale System",
    description:
      "Full-stack Point of Sale system for cafe and restaurant operations featuring table floor plans, 500+ menu items, and kitchen sync.",
    category: "Web & POS",
    repoName: "odoo-cafe-pos",
    image: null,
    technologies: ["TypeScript", "React", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/Saad2607/odoo-cafe-pos",
    liveUrl: null,
    featured: false,
    year: "2026",
    badge: "GitHub Repository",
    problemSolved:
      "Digitizes end-to-end cafe workflows across Admin analytics, Cashier floor plan ordering, payment checkout, and live kitchen ticket coordination.",
    highlights: [
      "Interactive floor plan and table management with high-speed order entry",
      "Support for a 500+ item mega menu with categories and modifiers",
      "Real-time kitchen order routing and live operational status tracking",
      "Dedicated Admin panel for discounts, staff, reports, and business metrics"
    ],
    architecture:
      "TypeScript + React frontend paired with a Node.js backend built for rapid counter POS operations."
  },
  {
    id: "cake-shop-app",
    title: "Sweet Delights",
    subtitle: "Artisan Cake Boutique Mobile App",
    description:
      "Flutter mobile cake store & delivery app with 2D/3D cake customization, midnight delivery scheduling, and OTP tracking.",
    category: "Mobile",
    repoName: "cake-shop-app",
    image: null,
    technologies: ["Flutter", "Dart", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/Saad2607/cake-shop-app",
    liveUrl: null,
    featured: false,
    year: "2026",
    badge: "GitHub Repository",
    problemSolved:
      "Delivers an interactive bakery shopping experience in Flutter with custom cake flavor/tier personalization, integrated admin mode, and OTP delivery handover.",
    highlights: [
      "Guest browsing and interactive 2D/3D cake customization with icing notes",
      "Midnight delivery scheduling and 4-digit OTP doorstep delivery tracking",
      "Integrated mobile Admin portal for catalog and live order management",
      "Express.js & MongoDB Atlas REST backend with UPI/COD checkout"
    ],
    architecture:
      "Flutter Material 3 cross-platform mobile client connected to a Node.js, Express, and MongoDB Atlas REST API."
  },
  {
    id: "interior-design",
    title: "LuxeSpace Interior Design",
    subtitle: "Architectural & Interior Showcase",
    description:
      "Responsive web showcase crafted for modern residential interior design concepts with curated room galleries and appointment UI.",
    category: "Web & POS",
    repoName: "interior-designing",
    image: "/projects/interior.png",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    githubUrl: "https://github.com/Saad2607/interior-designing",
    liveUrl: null,
    featured: false,
    year: "2024",
    badge: "GitHub Repository",
    problemSolved:
      "Created a clean, visual-first architectural showroom featuring curated interior room collections, responsive grids, and consultation booking UI.",
    highlights: [
      "Visual showcase layout highlighting modern residential spaces",
      "Responsive multi-column CSS Grid & Flexbox room design gallery",
      "Interactive navigation across Home, Designs, Why Us, and Appointments"
    ],
    architecture:
      "Semantic HTML5, modular CSS3 layouts, and vanilla JavaScript interactions."
  }
];

export const projectCategories = ["All", "Full Stack", "Web & POS", "Mobile"];

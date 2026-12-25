export interface SocialLinkConfig {
  label: string;
  url: string | null;
  placeholderNote: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  score: string;
  period: string;
  location: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  overview: string;
  purpose: string;
  features: string[];
  stack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  previewType: "ai-knowledge" | "ai-grievance" | "circlelend";
}

export interface CertificationItem {
  title: string;
  issuer: string;
  imageUrl?: string | null;
  verificationUrl?: string | null;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "MADHAN KUMAR S",
    displayName: "Madhan Kumar S",
    primaryRole: "AI & Data Science Developer",
    secondaryRole: "Software Engineer | Full-Stack Developer",
    tagline:
      "Building intelligent solutions through software engineering, AI, and modern technologies.",
    aboutIntro:
      "I am Madhan Kumar S, an Artificial Intelligence and Data Science undergraduate with a strong interest in software engineering and full-stack development. I enjoy building practical applications that combine modern web technologies, backend engineering, and artificial intelligence.",
    email: "kumarmathan12334@gmail.com",
    phone: "+91 6369461227",
    phoneHref: "tel:+916369461227",
    resumePath: "/resume.pdf",
  },
  socials: {
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/madhan-kumar-019831360/",
      placeholderNote: "LinkedIn profile URL",
    } satisfies SocialLinkConfig,
    github: {
      label: "GitHub",
      url: "https://github.com/madhankumar2318",
      placeholderNote: "GitHub profile URL",
    } satisfies SocialLinkConfig,
    leetcode: {
      label: "LeetCode",
      url: "https://leetcode.com/u/madhanSK/",
      placeholderNote: "LeetCode profile URL",
    } satisfies SocialLinkConfig,
  },
  navigation: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Certifications", href: "#certifications", id: "certifications" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
  education: [
    {
      institution: "JJ College of Engineering and Technology",
      degree: "B.Tech in Artificial Intelligence and Data Science",
      score: "CGPA: 8.0",
      period: "August 2023 – May 2027",
      location: "Trichy",
    },
    {
      institution: "Shri Jayendra Vidhyalaya CBSE School",
      degree: "Higher Secondary & Secondary Education",
      score: "SSLC: 81% · HSC: 63%",
      period: "June 2016 – May 2023",
      location: "Musiri",
    },
  ] satisfies EducationItem[],
  skills: [
    {
      category: "Programming Languages",
      description: "Core languages for backend logic, data modeling, and relational queries.",
      items: ["Java", "SQL"],
    },
    {
      category: "Frameworks",
      description: "Production backend architecture and RESTful service engineering.",
      items: ["Spring Boot"],
    },
    {
      category: "Cloud & DevOps",
      description: "Containerization and cloud infrastructure fundamentals.",
      items: ["Docker", "AWS"],
    },
    {
      category: "Developer Tools",
      description: "Version control and collaborative engineering workflows.",
      items: ["Git", "GitHub"],
    },
  ] satisfies SkillCategory[],
  experience: [
    {
      role: "Software Development Engineer Intern",
      company: "Cothon Solutions",
      location: "Hyderabad, Telangana",
      duration: "August 2025 – September 2025",
      responsibilities: [
        "Experienced building responsive web interfaces using Next.js, React, and Tailwind CSS for smooth navigation across desktop and mobile devices.",
        "Developed backend REST APIs with Java and Spring Boot to implement secure user login and PostgreSQL database management.",
        "Worked on full-stack deployment and implemented features including file uploads, live news, stock tracking, and AI chat.",
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      id: "autonomous-ai-knowledge-worker",
      number: "01",
      title: "Autonomous AI Knowledge Worker",
      subtitle: "Real-Time Retrieval & Document Intelligence Platform",
      overview:
        "An AI-powered interactive knowledge platform that combines real-time information retrieval, intelligent chat, and document-based question answering.",
      purpose:
        "Built to unify live external signals—news, stocks, and web search—with private document knowledge in a single streaming AI workspace.",
      features: [
        "Interactive dashboard for live news, stock tracking, and web search",
        "Real-time AI chat streaming",
        "RAG document search to extract insights from uploaded files",
        "Secure RESTful APIs",
        "PostgreSQL database",
        "Docker containerization",
      ],
      stack: ["Spring Boot", "Next.js", "TypeScript", "Docker", "RAG", "Render"],
      githubUrl: "https://github.com/madhankumar2318/Autonomous-AI-Knowledge-worker",
      liveUrl: "https://autonomous-ai-knowledge-worker.vercel.app/",
      imageSrc: "/images/project-ai-knowledge.jpg",
      imageAlt:
        "Autonomous AI Knowledge Worker dashboard showing live tech news, category filters, and AI assistant interface",
      imageWidth: 1897,
      imageHeight: 966,
      previewType: "ai-knowledge",
    },
    {
      id: "ai-grievance-system",
      number: "02",
      title: "AI Grievance System",
      subtitle: "Civic Complaint Triage & Role-Based Resolution Portal",
      overview:
        "A full-stack civic grievance management portal with AI-powered complaint processing and role-based access control.",
      purpose:
        "Streamlines civic issue reporting and resolution across administrative tiers with automated AI triage, spatial tracking, and verifiable closure.",
      features: [
        "Role-based access for Citizens, Officers, Collectors, and Chief",
        "BCrypt and JWT authentication with Supabase Row Level Security",
        "Google Gemini AI complaint analysis using text and photos",
        "Automated five-department routing, priority tagging, and duplicate detection",
        "Real-time in-app notifications and live GPS map tracking",
        "Before-and-after proof with downloadable PDF reports",
      ],
      stack: [
        "Spring Boot",
        "Next.js",
        "TypeScript",
        "React",
        "Supabase",
        "Vercel",
      ],
      githubUrl: "https://github.com/madhankumar2318/Ai-Grievance-System",
      liveUrl: "https://ai-grievance-system-beta.vercel.app/",
      imageSrc: "/images/project-ai-grievance.jpg",
      imageAlt:
        "AI Grievance System role-based access portal for Citizen User, Authority Officer, and Chief Admin",
      imageWidth: 1890,
      imageHeight: 953,
      previewType: "ai-grievance",
    },
    {
      id: "circlelend",
      number: "03",
      title: "CircleLend",
      subtitle: "Trusted Neighborhood Peer-to-Peer Item Sharing",
      overview:
        "A community lending web application that allows neighbors to safely borrow and lend everyday items.",
      purpose:
        "Enables hyper-local resource sharing with structured availability checks, verified in-person handovers, and transparent item condition records.",
      features: [
        "Community borrowing and lending with location radius filtering",
        "Date-conflict checks for overlapping reservation windows",
        "Six-digit PIN and QR handover verification",
        "Downloadable PDF receipts and email password reset",
        "JWT-secured REST APIs",
        "Live camera/photo condition snapshots for deposit protection",
      ],
      stack: ["Spring Boot", "React", "Tailwind CSS", "REST APIs", "JWT"],
      githubUrl: "https://github.com/madhankumar2318/CircleLend",
      liveUrl: "https://circlelend.vercel.app/",
      imageSrc: "/images/project-circlelend.jpg",
      imageAlt:
        "CircleLend neighborhood sharing platform showing hero banner, radius filter, and item cards including Ladder, SS Bat, iPhone 17, and DSLR Camera",
      imageWidth: 1220,
      imageHeight: 948,
      previewType: "circlelend",
    },
  ] satisfies ProjectItem[],
  certifications: [
    {
      title: "Azure AI Fundamentals",
      issuer: "Microsoft",
      imageUrl: null,
      verificationUrl: null,
    },
    {
      title: "Introduction to Machine Learning",
      issuer: "NPTEL",
      imageUrl: null,
      verificationUrl: null,
    },
    {
      title: "Cloud Computing Fundamentals",
      issuer: "Udemy",
      imageUrl: null,
      verificationUrl: null,
    },
    {
      title: "Claude 101",
      issuer: "Anthropic",
      imageUrl: null,
      verificationUrl: null,
    },
  ] satisfies CertificationItem[],
} as const;

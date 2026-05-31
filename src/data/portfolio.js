// ============================================================
// PORTFOLIO DATA — Edit this file to update all content
// ============================================================

export const profile = {
  name: "Fidel Ouma",
  alias: "Fidel",
  title: "Software Developer | Data Scientist | Networking Expert",
  tagline: "Building intelligent systems. Solving real problems. Leading with integrity.",
  bio: "Fidel Ouma is a software engineer with strong expertise in software and system development, specializing in web applications and machine learning solutions. He integrates his knowledge of cloud computing, DevOps, and database management to build scalable and efficient systems. Skilled in project and team management, I ensure seamless collaboration and timely delivery of high-impact projects. He is also passionate about data visualization and continuously seeks to create intelligent solutions that solve real-world problems effectively.",
  location: "Nairobi, Kenya",
  available: true,
  email: "fidelouma363@gmail.com",
  phone: "+254114745379",
  github: "https://github.com/FidelMolday",
  linkedin: "https://linkedin.com/in/fidel-ouma-699850291",
  twitter: "https://x.com/FIDELOUMA9",
  buymeacoffee: "https://buymeacoffee.com/fidelouma",
  cv: "/view-cv.html",
};

export const skills = {
  frontend: [
    { name: "HTML & CSS", level: 90 },
    { name: "JavaScript", level: 88 },
    { name: "React & Next.js", level: 85 },
    { name: "Angular.js", level: 75 },
    { name: "React Native", level: 78 },
  ],
  backend: [
    { name: "Python (Django & Flask)", level: 92 },
    { name: "PHP (Laravel)", level: 82 },
    { name: "C# (ASP.NET)", level: 78 },
    { name: "JS (MERN Stack)", level: 85 },
    { name: "SQL & PostgreSQL", level: 88 },
    { name: "MongoDB", level: 82 },
  ],
  dataScience: [
    { name: "Machine Learning & AI", level: 85 },
    { name: "Data Visualization (Power BI)", level: 88 },
    { name: "Python (Pandas, NumPy)", level: 90 },
    { name: "Scikit-learn", level: 82 },
    { name: "Prompt Engineering", level: 80 },
  ],
  tools: [
    "Python", "JavaScript", "PHP", "React",
    "Django", "Flask", "Laravel", "ASP.NET",
    "MongoDB", "PostgreSQL", "MySQL", "Firebase",
    "Git", "AWS", "Azure", "GitLab",
    "Power BI", "Anaconda", "Apache",
    "Canva", "Photoshop", "Premiere Pro",
    "Oracle", "MongoDB Compass",
  ],
};

export const certifications = [
  {
    name: "B.Sc. Computer Science",
    issuer: "University of Eldoret",
    year: "2022 – 2026",
    badge: "CS",
    color: "cyan",
  },
  {
    name: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    year: "2024",
    badge: "AWS",
    color: "orange",
  },
  {
    name: "CS50's Introduction to Data Science",
    issuer: "Harvard / edX",
    year: "2024",
    badge: "DS",
    color: "green",
  },
  {
    name: "Cisco CCNA",
    issuer: "Cisco Networking Academy",
    year: "2024",
    badge: "CCNA",
    color: "purple",
  },
];

export const projects = [
  {
    id: "ai-network-intrusion",
    title: "AI Network Intrusion Detection",
    category: "Machine Learning",
    status: "Live",
    year: "2026",
    description:
      "An AI-powered network intrusion detection system using machine learning to identify and classify security threats from imbalanced network traffic data.",
    longDescription:
      "Built an AI-based network intrusion detection system that processes imbalanced network traffic data to detect and classify security threats. Uses advanced ML techniques including data augmentation, SMOTE, and ensemble methods to handle class imbalance and achieve high detection accuracy.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Jupyter"],
    tags: ["ML", "Security", "Network"],
    github: "https://github.com/FidelMolday/Ai-network-intrusion-detection",
    live: null,
    featured: true,
    color: "cyan",
    stats: { stars: 0, forks: 0, issues: 0 },
  },
  {
    id: "mind-guard",
    title: "Mind Guard",
    category: "AI / Health",
    status: "Live",
    year: "2026",
    description:
      "A mental health support application leveraging AI to provide accessible mental wellness resources, mood tracking, and chatbot assistance.",
    longDescription:
      "Mind Guard is an AI-powered mental health application designed to provide accessible mental wellness support. Features include mood tracking, AI chatbot conversations for emotional support, resource recommendations, and a safe space for users to express their feelings. Built with a focus on privacy, empathy, and user wellbeing.",
    tech: ["Python", "JavaScript", "AI", "NLP"],
    tags: ["AI", "Health", "NLP"],
    github: "https://github.com/FidelMolday/Mind-guard",
    live: null,
    featured: true,
    color: "green",
    stats: { stars: 0, forks: 0, issues: 0 },
  },
  {
    id: "my-dashboard",
    title: "Sales Performance Dashboard",
    category: "Full Stack",
    status: "Live",
    year: "2025",
    description:
      "An interactive sales performance dashboard built with HTML, CSS, JavaScript, Node.js, Express, and SQLite for real-time business analytics.",
    longDescription:
      "Developed a fully interactive sales performance dashboard using core web technologies. Features include real-time data visualization, sales metrics tracking, interactive charts, and a responsive design. Built with Node.js and Express on the backend with a local SQLite database for efficient data storage and retrieval.",
    tech: ["JavaScript", "Node.js", "Express", "SQLite", "HTML", "CSS"],
    tags: ["Dashboard", "Full Stack", "Analytics"],
    github: "https://github.com/FidelMolday/My_Dashboard",
    live: null,
    featured: true,
    color: "purple",
    stats: { stars: 0, forks: 0, issues: 0 },
  },
  {
    id: "ai-recruiter",
    title: "AI Recruiter",
    category: "AI / HR",
    status: "Live",
    year: "2026",
    description:
      "An AI-powered recruitment tool that automates candidate screening, resume parsing, and job matching using machine learning.",
    longDescription:
      "Built an AI-driven recruitment platform that streamlines the hiring process. Features include automated resume parsing, candidate-job matching using NLP, skill extraction, and ranking algorithms. Helps recruiters quickly identify the best candidates by reducing manual screening time.",
    tech: ["JavaScript", "Python", "NLP", "Node.js"],
    tags: ["AI", "HR Tech", "NLP"],
    github: "https://github.com/FidelMolday/AI--Recruiter",
    live: null,
    featured: true,
    color: "orange",
    stats: { stars: 1, forks: 0, issues: 0 },
  },
  {
    id: "sda-study-assistant",
    title: "SDA Study Assistant",
    category: "AI / Education",
    status: "Live",
    year: "2026",
    description:
      "An AI-powered platform for the Seventh-day Adventist community featuring Bible study, EGW writings, SDA doctrines, and sermon preparation.",
    longDescription:
      "Built a comprehensive AI study assistant using Next.js 15+, TypeScript, and Tailwind CSS. Features include Bible verse spotlight, EGW writings integration, SDA doctrines explorer, devotionals, prophecy study tools, and sermon preparation aids. Powered by Framer Motion animations, Zustand state management, TanStack React Query, and a full Radix UI component system for a polished user experience.",
    tech: ["TypeScript", "Next.js 15", "Tailwind CSS", "Radix UI", "Framer Motion", "Zustand", "TanStack Query"],
    tags: ["AI", "Education", "Next.js"],
    github: "https://github.com/FidelMolday/SDA-Study-Assistant",
    live: null,
    featured: true,
    color: "blue",
    stats: { stars: 0, forks: 0, issues: 0 },
  },
  {
    id: "bips-college",
    title: "BIPS College Website",
    category: "Web Development",
    status: "Live",
    year: "2025",
    description:
      "A modern, responsive college website built with React, TypeScript, and Tailwind CSS featuring a clean UI and intuitive navigation.",
    longDescription:
      "Developed a comprehensive college website for BIPS using Vite, React, TypeScript, and Tailwind CSS with shadcn-ui components. Features include program listings, admissions information, faculty profiles, news and events, and a responsive design optimized for all devices. Built with a focus on accessibility, performance, and a clean modern aesthetic that reflects the institution's brand.",
    tech: ["TypeScript", "React", "Tailwind CSS", "Vite", "shadcn-ui"],
    tags: ["Education", "React", "TypeScript"],
    github: "https://github.com/FidelMolday/bips_college",
    live: null,
    featured: true,
    color: "cyan",
    stats: { stars: 0, forks: 0, issues: 0 },
  },
];

export const leadership = [
  {
    role: "Social Media Lead",
    org: "Google Developer Group (GDG)",
    period: "2023 – Present",
    description:
      "Coordinating communication and engagement within the developer community. Managing social media presence and driving community growth through strategic content and outreach.",
    icon: "users",
  },
  {
    role: "Church Leadership",
    org: "Eldership, Deaconry & Treasury",
    period: "2022 – Present",
    description:
      "Serving in various capacities including eldership, deaconry, and treasury. Managing fundraising projects and acquisitions, leading with commitment, integrity, and strategic focus.",
    icon: "heart",
  },
  {
    role: "Academic & Technical Team Lead",
    org: "University of Eldoret",
    period: "2022 – Present",
    description:
      "Leading multiple academic and technical project teams, ensuring effective collaboration and timely completion. Organizing study groups and driving innovation in computer science projects.",
    icon: "book",
  },
];

export const experience = [
  {
    title: "Web & System Developer",
    company: "Self-Employed / Freelance",
    period: "2021 – Present",
    type: "Full-time",
    description:
      "Over 4 years of experience in system development, creating seamless and scalable web applications and systems. Proficient in JavaScript and its frameworks including Next.js, AngularJS, and React, as well as Python and its popular frameworks. Experienced in developing AI chatbots and integrating them into web solutions to enhance user interaction and automation.",
    highlights: [
      "Built scalable web applications using Python-Django, Flask, and the MERN stack",
      "Developed and integrated AI chatbots into web solutions for enhanced automation",
      "Created systems using C# ASP.NET, PHP Laravel, and React Native",
      "Managed version control, deployment, and cloud infrastructure",
    ],
  },
  {
    title: "Data Science & ML Practitioner",
    company: "Freelance / Projects",
    period: "2023 – Present",
    type: "Full-time",
    description:
      "Practical experience in data science and machine learning including data analysis, visualization, and building predictive models to extract insights and support decision-making. Skilled in using Python libraries such as Pandas, NumPy, Matplotlib, and Scikit-learn for data exploration and model deployment.",
    highlights: [
      "Gained hands-on experience with Power BI for advanced data visualization at World Vision",
      "Developed and deployed machine learning models to solve real-world problems",
      "Transformed raw data into meaningful insights and intelligent solutions",
    ],
  },
  {
    title: "IT Support Intern",
    company: "World Vision",
    period: "2023",
    type: "Internship",
    description:
      "Gained hands-on IT support experience during attachment at World Vision. Responsible for troubleshooting hardware and software issues, configuring systems, and ensuring smooth network operations. Supported users with installation, maintenance, and technical guidance.",
    highlights: [
      "Troubleshot hardware and software issues ensuring minimal downtime",
      "Configured systems and maintained IT infrastructure",
      "Provided technical guidance and support to end users",
      "Developed skills in basic system management and networking technologies",
    ],
  },
  {
    title: "Networking Technician",
    company: "World Vision",
    period: "2023",
    type: "Internship",
    description:
      "Practical experience in networking technology including setting up, configuring, and maintaining network devices to ensure reliable connectivity. Developed skills through hands-on work at World Vision and Cisco CCNA coursework.",
    highlights: [
      "Set up, configured, and maintained network devices for reliable connectivity",
      "Performed network troubleshooting and configured switches and routers",
      "Maintained secure and stable network operations",
    ],
  },
];

export const stats = [
  { label: "Years Experience", value: "4+", color: "cyan" },
  { label: "Projects Delivered", value: "50+", color: "green" },
  { label: "GitHub Repos", value: "180", color: "purple" },
  { label: "Certifications", value: "5+", color: "orange" },
];

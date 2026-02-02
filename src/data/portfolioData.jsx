import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaReact, FaNodeJs, FaDatabase, FaCode, FaHtml5, FaCss3Alt, FaWordpress, FaFigma, FaJava, FaAws } from 'react-icons/fa'; // Example icons
import { SiExpress, SiMongodb, SiFirebase, SiTailwindcss, SiJavascript, SiTypescript, SiCplusplus, SiPython, SiMysql, SiDocker, SiKubernetes, SiSpringboot, Si365Datascience } from 'react-icons/si'; // More specific tech icons

export const personalInfo = {
  name: "Rajiv Ranjan",
  title: "Software Developer",
  email: "sunnysinghv3@gmail.com", // Placeholder - update with actual email
  linkedin: "https://linkedin.com/in/rajivranjan3097", // Placeholder - update with actual LinkedIn
  github: "https://github.com/SunnySingh28", // Placeholder - update with actual GitHub
  resumeLink: "https://drive.google.com/file/d/1EK2rDjhKGD38EJxTnELrc0w2W0UqDH5y/view?usp=sharing", // External resume link
  bio: "Passionate Software Developer from IIITM Gwalior with expertise in building scalable applications and solving complex problems. Eager to leverage modern technologies to create impactful solutions and contribute to innovative projects.",
  shortBio: "I build scalable software solutions." // For Hero section
};

export const education = [
  {
    institution: "ABV-IIITM Gwalior",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    duration: "2022 - 2026", // Placeholder - update with actual duration
    
  },
  {
    institution: "Govt. Polytechnic Gopalganj", // Placeholder - update with actual school name
    degree: "Diploma in Civil Engineering",
    duration: "2018 - 2021", // Placeholder - update with actual duration
    
  },
  
];

export const projects = [
  {
    title: "Graphic-Lab",
    tech: ["Next JS", "Node.js", "Typescript", "Convex DB"],
    description: "Built a real-time collaborative whiteboard enabling multiple users to draw and edit together. Implemented smooth canvas interactions like move, resize, and undo/redo with efficient shared state management.",
    date: "2025",
    githubLink: "https://github.com/SunnySingh28/graphic-lab", // Placeholder
    liveLink: null, // Placeholder
    category: "Full Stack",
    icon: <FaReact size={24} className="text-accent-1"/>
  },
  {
    title: "Quizi",
    tech: ["React JS", "Node.js", "Express.js", "MongoDB"],
    description: "A full-stack quiz platform supporting real-time quiz sessions, timers, and performance analytics, built with modern web technologies and containerized deployment for scalability and consistency.",
    date: "2024",
    githubLink: "https://github.com/SunnySingh28/quizi", // Placeholder
    liveLink: null, // Placeholder
    category: "Full Stack",
    icon: <FaReact size={24} className="text-accent-1"/>
  },
  {
    title: "Blinkit Sales Performance Analysis",
    tech: ["Power BI" , "Excel"],
    description: "A data analysis project that uncovers sales and outlet performance trends using dashboards and KPIs, highlighting actionable business insights through structured data processing and visualization.",
    date: "2025",
    githubLink: "https://github.com/SunnySingh28/BlinkIT-Sales-Performance-Analysis", // Placeholder
    liveLink: null, // Placeholder
    category: "Data Analytics",
    icon: <SiMysql  size={24} className="text-accent-1"/>
  },
  {
    title: "Docubot",
    tech: ["Python", "Django", "PyTorch"],
    description: "An intelligent document assistant that enables semantic search and question answering over PDFs and text files using transformer-based embeddings, delivering real-time insights through an interactive web interface.",
    date: "2024",
    githubLink: "https://github.com/SunnySingh28/docubot", // Placeholder
    liveLink: null, // Placeholder
    category: "AI/ML",
    icon: <SiPython size={24} className="text-accent-1"/>
  },
  {
    title: "Talentscout",
    tech: ["Python", "FastAPI", "MongoDB"],
    description: "An autonomous AI recruiting agent that sources LinkedIn profiles, scores candidates using multi-factor fit algorithms, and generates personalized outreach messages at scale using LLMs and FastAPI.",
    date: "2025",
    githubLink: "https://github.com/SunnySingh28/talentscout", // Placeholder
    liveLink: null, // Placeholder
    category: "AI/ML",
    icon: <SiPython size={24} className="text-accent-1"/>
  },
];

export const skills = {
  languages: [
    { name: "C/C++", icon: <SiCplusplus /> },
    { name: "Python", icon: <SiPython /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "SQL", icon: <FaDatabase /> },
  ],
  frameworksAndLibraries: [
    { name: "React JS", icon: <FaReact /> },
    { name: "Node JS", icon: <FaNodeJs /> },
    { name: "Express JS", icon: <SiExpress /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  ],
  toolsAndPlatforms: [
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "Git & GitHub", icon: <FaGithub /> },
    { name: "Docker", icon: <SiDocker /> },
    { name: "AWS", icon: <FaAws /> },
    { name: "VS Code", icon: <FaCode /> },
  ],
};

export const leadershipAndInvolvement = [
  {
    role: "Research Intern",
    organization: "ABV-IIITM Gwalior",
    duration: "May 2025 - Aug 2025",
    points: [
      "I explored how real-time collaboration works by building an interactive whiteboard where multiple users can draw, edit, and sync changes instantly. The focus was on making interactions feel smooth and natural while efficiently handling shared state and user actions behind the scenes.",
    ],
  },
  {
    role: "SDE Intern",
    organization: "Finexos",
    duration: "Nov 2024 - April 2025",
    points: [
      "I worked on improving how business data is visualized by building clean and responsive dashboard interfaces. Most of my time went into refining the user experience, making the UI faster, and ensuring live data updates felt seamless and reliable.",
    ],
  },
];

export const socialLinks = {
  linkedin: { url: personalInfo.linkedin, icon: <FaLinkedin size={24} /> },
  github: { url: personalInfo.github, icon: <FaGithub size={24} /> },
  email: { url: `mailto:${personalInfo.email}`, icon: <FaEnvelope size={24} /> },
  // phone: { url: `tel:${personalInfo.phone}`, icon: <FaPhone size={24} /> }, // Optional
};
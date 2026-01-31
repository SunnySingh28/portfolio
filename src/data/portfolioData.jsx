import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaReact, FaNodeJs, FaDatabase, FaCode, FaHtml5, FaCss3Alt, FaWordpress, FaFigma, FaJava, FaAws } from 'react-icons/fa'; // Example icons
import { SiExpress, SiMongodb, SiFirebase, SiTailwindcss, SiJavascript, SiTypescript, SiCplusplus, SiPython, SiMysql, SiDocker, SiKubernetes, SiSpringboot } from 'react-icons/si'; // More specific tech icons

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
    degree: "Integrated Post Graduate (B.Tech + M.Tech) in Information Technology",
    duration: "2022 – 2026", // Placeholder - update with actual duration
    
  },
  {
    institution: "Senior Secondary School", // Placeholder - update with actual school name
    degree: "Diploma",
    duration: "2018 - 2021", // Placeholder - update with actual duration
    
  },
  
];

export const projects = [
  {
    title: "E-Commerce Platform",
    tech: ["React JS", "Node.js", "Express.js", "MongoDB"],
    description: "Built a full-featured e-commerce platform with user authentication, product catalog, shopping cart, and payment integration. Implemented RESTful APIs and responsive UI design.",
    date: "2024 – Present",
    githubLink: "https://github.com/rajivranjan/ecommerce-platform", // Placeholder
    liveLink: null, // Placeholder
    category: "Full Stack",
    icon: <FaReact size={24} className="text-accent-1"/>
  },
  {
    title: "Task Management System",
    tech: ["React JS", "Node.js", "Express.js", "MySQL"],
    description: "Developed a collaborative task management application with real-time updates, task assignment, progress tracking, and team collaboration features. Increased team productivity by 30%.",
    date: "2024",
    githubLink: "https://github.com/rajivranjan/task-manager", // Placeholder
    liveLink: null, // Placeholder
    category: "Full Stack",
    icon: <FaReact size={24} className="text-accent-1"/>
  },
  {
    title: "Student Portal System",
    tech: ["Java", "Spring Boot", "MySQL", "REST API"],
    description: "Created a comprehensive student portal for IIITM Gwalior with course registration, grade tracking, and attendance management. Served 500+ students with 99% uptime.",
    date: "2023 – 2024",
    githubLink: "https://github.com/rajivranjan/student-portal", // Placeholder
    liveLink: null, // Placeholder
    category: "Backend",
    icon: <FaJava size={24} className="text-accent-1"/>
  },
  {
    title: "Real-time Chat Application",
    tech: ["React JS", "Node.js", "Socket.io", "MongoDB"],
    description: "Built a real-time chat application with features like group chats, file sharing, message encryption, and typing indicators. Supports 1000+ concurrent users.",
    date: "2023",
    githubLink: "https://github.com/rajivranjan/chat-app", // Placeholder
    liveLink: null, // Placeholder
    category: "Full Stack",
    icon: <FaNodeJs size={24} className="text-accent-1"/>
  },
  {
    title: "Data Analytics Dashboard",
    tech: ["Python", "Flask", "React.js", "PostgreSQL"],
    description: "Developed an interactive analytics dashboard for visualizing complex datasets with real-time charts, filters, and export functionality. Reduced data analysis time by 50%.",
    date: "2023",
    githubLink: "https://github.com/rajivranjan/analytics-dashboard", // Placeholder
    liveLink: null, // Placeholder
    category: "Data Analytics",
    icon: <SiPython size={24} className="text-accent-1"/>
  },
];

export const skills = {
  languages: [
    { name: "C/C++", icon: <SiCplusplus /> },
    { name: "Java", icon: <FaJava /> },
    { name: "Python", icon: <SiPython /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "SQL", icon: <FaDatabase /> },
  ],
  frameworksAndLibraries: [
    { name: "React JS", icon: <FaReact /> },
    { name: "Node JS", icon: <FaNodeJs /> },
    { name: "Express JS", icon: <SiExpress /> },
    { name: "Spring Boot", icon: <SiSpringboot /> },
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
    duration: "Jan 2025 – Jul 2025",
    points: [
      "Conducted research on cutting-edge technologies and contributed to academic projects.",
      "Collaborated with faculty and research teams to develop innovative solutions.",
    ],
  },
  {
    role: "SDE Intern",
    organization: "Finexos",
    duration: "Jul 2025 – Jan 2026",
    points: [
      "Developed and maintained scalable software solutions for fintech applications.",
      "Collaborated with cross-functional teams to deliver high-quality features on schedule.",
    ],
  },
];

export const socialLinks = {
  linkedin: { url: personalInfo.linkedin, icon: <FaLinkedin size={24} /> },
  github: { url: personalInfo.github, icon: <FaGithub size={24} /> },
  email: { url: `mailto:${personalInfo.email}`, icon: <FaEnvelope size={24} /> },
  // phone: { url: `tel:${personalInfo.phone}`, icon: <FaPhone size={24} /> }, // Optional
};
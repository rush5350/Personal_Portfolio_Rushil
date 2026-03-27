import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPhp,
  FaPython, FaJava, FaDatabase, FaLinux, FaWindows, FaGithub, FaLinkedin,
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload
} from 'react-icons/fa';
import {
  SiCplusplus, SiC, SiMongodb, SiMysql, SiTailwindcss
} from 'react-icons/si';

export const personalInfo = {
  name: "Rushil Saini",
  tagline: "Aspiring Full Stack Developer",
  objective: "Computer Science student at LPU with expertise in C++ and full-stack web technologies. Passionate about developing secure and high-performance systems, seeking an entry-level software development role.",
  location: "Rewari, Haryana, India",
  phone: "+91 7014865214",
  email: "sainirushil3@gmail.com",
  linkedin: "https://www.linkedin.com/in/rushil23",
  github: "https://github.com/rushil53555",
};

export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Lovely Professional University",
    year: "2022 – 2026",
    score: "CGPA: 5.78",
    icon: "🎓",
  },
  {
    degree: "Senior Secondary (12th)",
    institution: "Suraj School",
    year: "2022",
    score: "86%",
    icon: "📚",
  },
  {
    degree: "Secondary (10th)",
    institution: "Suraj School",
    year: "2020",
    score: "86%",
    icon: "📖",
  },
];

export const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", icon: SiC, level: 80, color: "#A8B9CC" },
      { name: "C++", icon: SiCplusplus, level: 85, color: "#00599C" },
      { name: "Python", icon: FaPython, level: 70, color: "#3776AB" },
      { name: "Java", icon: FaJava, level: 75, color: "#ED8B00" },
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "HTML5", icon: FaHtml5, level: 90, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, level: 85, color: "#1572B6" },
      { name: "JavaScript", icon: FaJs, level: 80, color: "#F7DF1E" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: 80, color: "#06B6D4" },
      { name: "Node.js", icon: FaNodeJs, level: 65, color: "#339933" },
      { name: "PHP", icon: FaPhp, level: 70, color: "#777BB4" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", icon: SiMysql, level: 75, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, level: 65, color: "#47A248" },
    ],
  },
  {
    title: "Tools & OS",
    skills: [
      { name: "Linux", icon: FaLinux, level: 70, color: "#FCC624" },
      { name: "Windows", icon: FaWindows, level: 85, color: "#0078D6" },
      { name: "GitHub", icon: FaGithub, level: 80, color: "#c9d1d9" },
    ],
  },
];

export const projects = [
  {
    title: "Smart City Solutions",
    description:
      "A centralized urban management portal providing real-time updates for city infrastructure, services, and utilities. Built with a focus on scalability and fast performance.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Tailwind"],
    github: "https://github.com/rushil53555",
    live: null,
    gradient: "from-blue-500 to-cyan-400",
    emoji: "🏙️",
  },
  {
    title: "Secure File Access System",
    description:
      "A robust file upload and management system with end-to-end authentication, role-based access control, and enterprise-grade data security features.",
    tech: ["HTML", "JavaScript", "Tailwind CSS", "PHP", "MySQL"],
    github: "https://github.com/rushil53555",
    live: null,
    gradient: "from-purple-500 to-pink-400",
    emoji: "🔒",
  },
  {
    title: "Competitive Programming Training",
    description:
      "Extensive practice solving complex Data Structures & Algorithms problems, improving coding efficiency, logical reasoning, and competitive problem-solving skills.",
    tech: ["C++", "DSA", "Problem Solving", "Algorithms"],
    github: "https://github.com/rushil53555",
    live: null,
    gradient: "from-emerald-500 to-teal-400",
    emoji: "🏆",
  },
];

export const certifications = [
  {
    title: "Java Certification",
    issuer: "iamNeo",
    icon: "☕",
    color: "#ED8B00",
  },
  {
    title: "Object-Oriented Programming",
    issuer: "Online Certification",
    icon: "🧩",
    color: "#6366F1",
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "Online Certification",
    icon: "🔗",
    color: "#10B981",
  },
  {
    title: "Mastering Java for App Dev",
    issuer: "Online Certification",
    icon: "📱",
    color: "#F59E0B",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

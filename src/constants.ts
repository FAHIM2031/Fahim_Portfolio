import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    title: "CourseShera",
    description: "An AI-powered platform that organizes fragmented course resources (slides, PDFs, code) into a structured system with intelligent search and automated study material generation.",
    tags: ["FastAPI", "Next.js", "LLMs", "RAG", "PostgreSQL"],
    link: "https://github.com/FAHIM2031/Course_Shera",
    category: "Web"
  },
  {
    title: "JUSC Official Website",
    description: "Developed the official website for Jahangirnagar University Science Club to showcase club activities, events, and announcements.",
    tags: ["React", "Node.js", "Supabase", "Tailwind"],
    link: "https://juscbd.org",
    category: "Web"
  },
  {
    title: "Aspect-Based Sentiment Analysis",
    description: "A machine learning project focused on extracting sentiments from text based on specific aspects, providing granular insights.",
    tags: ["Python", "NLP", "Scikit-learn", "Pandas"],
    link: "https://github.com/FAHIM2031/Aspect-based-sentiment-analysis",
    category: "ML"
  },
  {
    title: "Earthquake Decision Support Dashboard",
    description: "A data science project featuring a dashboard for earthquake decision support, utilizing data visualization and analysis.",
    tags: ["Python", "Plotly", "Seaborn", "Pandas"],
    link: "https://github.com/FAHIM2031/DS_project_Earthquake_decision_support_dashboard",
    category: "Data Science"
  },
  {
    title: "Bkash Prototype CLI",
    description: "A command-line interface prototype for Bkash, simulating mobile financial transactions with secure logic.",
    tags: ["Python", "CLI", "Algorithms"],
    link: "https://github.com/FAHIM2031/Bkash_Prototype_CLI",
    category: "CLI"
  }
];

export const SKILLS: Skill[] = [
  { name: "Python", category: "Language" },
  { name: "C/C++", category: "Language" },
  { name: "JavaScript/TypeScript", category: "Language" },
  { name: "Java", category: "Language" },
  { name: "PHP", category: "Language" },
  { name: "Machine Learning", category: "Domain" },
  { name: "Deep Learning", category: "Domain" },
  { name: "NLP", category: "Domain" },
  { name: "Computer Vision", category: "Domain" },
  { name: "LLMs & RAG", category: "Domain" },
  { name: "React/Next.js", category: "Framework" },
  { name: "FastAPI", category: "Framework" },
  { name: "Node.js", category: "Framework" },
  { name: "PyTorch", category: "Framework" },
  { name: "Scikit-learn", category: "Framework" },
  { name: "MySQL/PostgreSQL", category: "Tool" },
  { name: "Supabase", category: "Tool" },
  { name: "Git/GitHub", category: "Tool" },
  { name: "Linux", category: "Tool" }
];

export const ACHIEVEMENTS = [
  {
    title: "BUET CSE FEST Hackathon-2026",
    detail: "Top 20 Finalist (Team APIC Fail)",
    icon: "Trophy"
  },
  {
    title: "INNOVATEX Hackathon",
    detail: "Top 20 Finalist (Team JU Script Squad)",
    icon: "Trophy"
  },
  {
    title: "Competitive Programming",
    detail: "IEEE Xtreme 19.0 & ICPC Asia Dhaka Regional Preliminary 2025 Participant",
    icon: "Code"
  },
  {
    title: "Problem Solving",
    detail: "230+ Solved on Codeforces, 20+ on LeetCode",
    icon: "Target"
  }
];

export const EDUCATION = [
  {
    school: "Jahangirnagar University",
    degree: "B.Sc. in Information and Communication Technology",
    period: "Jan 2023 – May 2027",
    cgpa: "3.80 (Up to 5th semester)"
  },
  {
    school: "Milestone College",
    degree: "HSC (Science)",
    period: "June 2018 – February 2020",
    cgpa: "5.00"
  }
];

export const SOCIAL_LINKS = {
  github: "https://github.com/FAHIM2031",
  linkedin: "https://www.linkedin.com/in/khaleduzzaman-fahim-7825661a1",
  email: "khaleduzzamanfahim@gmail.com"
};

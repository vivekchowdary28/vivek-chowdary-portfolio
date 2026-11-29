/* ============================================================
   VIVEK CHOWDARY — Portfolio Content
   ------------------------------------------------------------
   This is the single source of truth for the site content.
   Edit the objects below to update projects, academics, skills
   and links. The page renders automatically from this file.
   ============================================================ */

const SITE = {
  name: "Vivek Chowdary",
  email: "dhabbaravivekchowdary@gmail.com",
  github: "https://github.com/vivekchowdary28",
  linkedin: "https://www.linkedin.com/in/vivek-chowdary-22722a392",
  resumeUrl: null, // Set to a real PDF path (e.g. "assets/resume.pdf") once available. Stays hidden while null.
  marquee: [
    "Learning Through Code",
    "Building Practical Projects",
    "Growing Into Software Engineering",
  ],
};

/* ---------- Academic timeline (verified facts only) ---------- */
const ACADEMICS = [
  {
    year: "2022",
    title: "10th Standard",
    org: "Secondary Education",
    desc: "Completed 10th standard with 64.67%.",
    tag: "Milestone",
  },
  {
    year: "2024",
    title: "Intermediate",
    org: "Higher Secondary Education",
    desc: "Completed intermediate education with 78.8%.",
    tag: "Milestone",
  },
  {
    year: "2024",
    title: "JEE Main",
    org: "Joint Entrance Examination",
    desc: "Appeared in JEE Main 2024 and qualified for JEE Advanced.",
    tag: "National Exam",
  },
  
  {
    year: "2025",
    title: "B.Tech in Data Science and Artificial Intelligence",
    org: "Indian Institute of Technology Bhilai",
    desc: "Admitted to the B.Tech programme in Data Science and Artificial Intelligence in 2025.",
    tag: "Current",
    featured: true,
  },
];

/* ---------- Featured projects (excluding the Rank2Seat case study,
   which is hand-written in index.html because of its depth) ---------- */
const FEATURED = [
  {
    title: "VORTEX",
    status: "live", // live | experimental | archived
    statusLabel: "Live · Early Stage",
    desc: "An AI video automation platform — an early-stage product with a live landing experience and onboarding flow, built to explore automated video pipelines.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    live: "https://vortex-ai-psi.vercel.app",
    repo: "https://github.com/vivekchowdary28/vortex-ai",
  },
  {
    title: "AI Campus Helpdesk",
    status: "experimental",
    statusLabel: "Hackathon MVP",
    desc: "A Flutter app built at a hackathon for IIT Bhilai: an AI chat helpdesk for mess menus, exam schedules, faculty and forms — with Google Gemini answering questions and an admin flow that verifies and stores reliable answers for reuse.",
    tags: ["Flutter", "Dart", "Firebase", "Google Gemini API"],
    live: null,
    repo: "https://github.com/vivekchowdary28/ai-campus-helpdesk",
  },
];

/* ---------- All other projects (GitHub archive, honest status) ---------- */
const PROJECTS = [
  {
    title: "Dad's Legacy Empire",
    status: "experimental",
    statusLabel: "Work in Progress",
    desc: "An e-commerce storefront I’m actively developing for Dad’s Legacy Empire. The current build includes a product catalogue, product detail pages, cart and checkout flows, account and profile screens, and an admin area.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    live: null,
    repo: "https://github.com/vivekchowdary28/dads-legacy-empire",
  },
  {
    title: "Demoproject",
    status: "experimental",
    statusLabel: "Ongoing Practice Project",
    desc: "A Python practice repository with small exercises covering functions, strings, lists, and file handling. I use it to experiment, practise coding, and improve my development skills.",
    tags: ["Python"],
    live: null,
    repo: "https://github.com/vivekchowdary28/Demoproject",
  },
  {
    title: "AlgoVision 2",
    status: "experimental",
    statusLabel: "Experimental",
    desc: "Smart Optimization System using Data Structures and Algorithms — an exploration of algorithmic problem solving in Java.",
    tags: ["Java", "DSA"],
    live: null,
    repo: "https://github.com/vivekchowdary28/AlgoVision2-",
  },
  {
    title: "app",
    status: "archived",
    statusLabel: "Early Experiment",
    desc: "An early JavaScript experiment from my first months of learning to build for the web.",
    tags: ["JavaScript"],
    live: null,
    repo: "https://github.com/vivekchowdary28/app",
  },
  {
    title: "Early Learning Repos",
    status: "archived",
    statusLabel: "Learning Archive",
    desc: "First steps in code — small C and Python practice repositories from when I was starting out.",
    tags: ["C", "Python"],
    live: null,
    repo: "https://github.com/vivekchowdary28?tab=repositories",
  },
];

/* ---------- Skills and learning areas (honest, non-graded labels) ---------- */
const SKILL_GROUPS = [
  {
    title: "Programming",
    skills: [
      { name: "Python", label: "Practising" },
      { name: "JavaScript", label: "Building Projects With" },
      { name: "TypeScript", label: "Building Projects With" },
      { name: "Java", label: "Practising" },
      { name: "Dart", label: "Building Projects With" },
      { name: "C", label: "Practising" },
    ],
  },
  {
    title: "Core Foundations",
    skills: [
      { name: "Data Structures & Algorithms", label: "Practising" },
      { name: "Problem Solving", label: "Practising" },
    ],
  },
  {
    title: "Technology Interests",
    skills: [
      { name: "Artificial Intelligence & Machine Learning", label: "Learning" },
      { name: "Data Science & Analytics", label: "Learning" },
      { name: "Backend Engineering", label: "Learning" },
      { name: "Data Engineering", label: "Learning" },
      { name: "SaaS & Product Development", label: "Exploring" },
    ],
  },
];

const LEARNING = [
  {
    title: "Python Programming",
    desc: "Practising programming fundamentals through exercises and hands-on work.",
  },
  {
    title: "DSA & Problem Solving",
    desc: "Strengthening core data structures, algorithms, and problem-solving habits.",
  },
  {
    title: "AI/ML Fundamentals",
    desc: "Exploring foundational concepts in artificial intelligence and machine learning.",
  },
  {
    title: "Backend Development",
    desc: "Learning how backend services and application APIs are structured.",
  },
  {
    title: "Data Science",
    desc: "Building familiarity with data analysis and the data-science workflow.",
  },
];

const EXPERIENCE = [
  {
    period: "Feb 2026 — Mar 2026",
    organization: "Futureex.ai",
    title: "Data Structures & Algorithms Mentorship Programme",
    type: "Mentorship",
    desc: "Participated in a mentorship programme focused on developing problem-solving and programming knowledge through structured DSA practice.",
  },
];

/* Expose to main.js */
window.SITE = SITE;
window.ACADEMICS = ACADEMICS;
window.FEATURED = FEATURED;
window.PROJECTS = PROJECTS;
window.SKILL_GROUPS = SKILL_GROUPS;
window.LEARNING = LEARNING;
window.EXPERIENCE = EXPERIENCE;

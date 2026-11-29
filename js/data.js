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
    "Exploring Technology",
    "Building Products",
    "Creating What’s Next",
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
    title: "B.Tech, Data Science & Artificial Intelligence",
    org: "Indian Institute of Technology Bhilai",
    desc: "Admitted to the Bachelor of Technology programme in Data Science and Artificial Intelligence at IIT Bhilai.",
    tag: "Current",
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

/* ---------- Technology areas of interest (no proficiency claims) ---------- */
const SKILLS = [
  { name: "Python", note: "Language" },
  { name: "Data Structures & Algorithms", note: "Foundations" },
  { name: "Artificial Intelligence", note: "Field" },
  { name: "Machine Learning", note: "Field" },
  { name: "Data Science", note: "Field" },
  { name: "Backend Engineering", note: "Craft" },
  { name: "Data Engineering", note: "Craft" },
  { name: "SaaS Development", note: "Building" },
  { name: "Product Development", note: "Building" },
];

/* Expose to main.js */
window.SITE = SITE;
window.ACADEMICS = ACADEMICS;
window.FEATURED = FEATURED;
window.PROJECTS = PROJECTS;
window.SKILLS = SKILLS;

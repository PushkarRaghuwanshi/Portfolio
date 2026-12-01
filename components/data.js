// All content below comes from Pushkar's resume (public/Pushkar_Raghuwanshi_Resume.pdf).
// Empty arrays are hidden automatically, together with their nav link.
// To add something later (e.g. achievements or coding profiles), just fill in the array.

export const profile = {
  name: "Pushkar Raghuwanshi",
  initials: "PR",
  role: "Software Developer",
  tagline:
    "I build production SaaS platforms with React, Next.js and Node.js, from fast, data-heavy dashboards to the APIs and pipelines behind them.",
  email: "pushkarraghuwanshi28@gmail.com",
  github: "https://github.com/PushkarRaghuwanshi",
  linkedin: "https://www.linkedin.com/in/pushkar-raghuwanshi/",
  resume: "/Pushkar_Raghuwanshi_Resume.pdf",
  resumePreview: "/resume-preview.webp", // image of the PDF's page, so the preview works on every phone and browser
  photo: "/ProfilePic.png",
};

export const stats = [
  { value: "100K+", label: "Users on platforms I've shipped" },
  { value: "40%", label: "Faster page loads delivered" },
  { value: "~1,000", label: "Shipments a day through my TMS modules" },
  { value: "5", label: "Enterprise clients on my HRMS modules" },
];

export const about = [
  "I'm a Software Developer at iSourse Technologies in New Delhi, where I ship production SaaS platforms (TMS, HRMS, CRM and vendor onboarding) used by 100,000+ users and trusted by clients including Swiggy, XpressBees, Shiprocket and DishTV.",
  "My work spans the full stack: a company-wide browser-based SQL Editor, shipment-lifecycle modules handling around 1,000 shipments a day, a no-code payout formula builder for XpressBees, and performance work that cut page load time by 40%.",
  "Outside work I've built and deployed full-stack products end to end, including a live e-commerce platform for a publisher, shipped with Docker, GitHub Actions CI/CD and AWS EC2.",
];

export const highlights = [
  { title: "Currently", text: "Software Developer at iSourse Technologies" },
  { title: "Education", text: "B.Tech, Samrat Ashok Technological Institute" },
  { title: "Core stack", text: "React, Next.js, Node.js, MongoDB, MySQL" },
];

export const skills = [
  { group: "Languages", icon: "code", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
  { group: "Frontend", icon: "layout", items: ["React.js", "Next.js", "Redux Toolkit", "Tailwind CSS", "Bootstrap"] },
  { group: "Backend", icon: "server", items: ["Node.js", "Express.js", "REST APIs"] },
  { group: "Databases", icon: "db", items: ["MongoDB", "MySQL", "Firebase"] },
  { group: "DevOps & Tools", icon: "tool", items: ["GitHub Actions (CI/CD)", "Git", "GitHub", "Postman"] },
];

export const experience = [
  {
    role: "Software Developer",
    company: "iSourse Technologies",
    url: "https://isourse.com",
    location: "New Delhi, India",
    period: "May 2025 – Present",
    current: true,
    points: [
      "Shipped production SaaS platforms (TMS, HRMS, CRM, vendor onboarding) used by 100,000+ users and trusted by clients including Swiggy, XpressBees, Shiprocket and DishTV.",
      "Built a browser-based SQL Editor adopted company-wide, giving teams a single controlled tool for routine data queries, removing backend dependency and reducing the need to share direct database access, which strengthened data security.",
      "Cut page load time by 40% using code-splitting, lazy loading and route-based chunking in React and Vite, making data-heavy screens noticeably faster.",
      "Developed TMS modules for the full shipment lifecycle (pickup, trip creation, load-and-scan, dispatch) plus route management and rate-matrix pricing, handling approximately 1,000 shipments per day.",
      "Built HRMS modules (recruitment, onboarding, salary, compliance, exit clearance) for five enterprise clients and a no-code Payout Formula Builder for XpressBees that lets non-developers configure nested IF/ELSE payout logic.",
    ],
    tags: ["React", "Vite", "SaaS", "TMS", "HRMS", "CRM"],
  },
  {
    role: "Frontend Developer",
    company: "Atoz DemandGen",
    location: "Remote",
    period: "Feb 2025 – Apr 2025",
    points: [
      "Delivered client-facing web interfaces across multiple projects in three months, turning designs and business requirements into fast, responsive experiences that work on every device.",
      "Contributed to the MX Executor MVP across frontend and backend using React, Node.js and REST APIs, connecting user workflows to backend services.",
      "Automated email notifications and backup workflows with n8n, cutting repetitive manual work and making daily operations more consistent.",
    ],
    tags: ["React", "Node.js", "REST APIs", "n8n"],
  },
];

export const projects = [
  {
    title: "Dinesh Publication",
    subtitle: "Client e-commerce platform",
    description:
      "Replaced a publisher's WordPress store with a custom SEO-friendly Next.js storefront and React admin dashboard, now live and processing real orders.",
    points: [
      "19-table MySQL schema and Express REST API for catalog and bundle pricing.",
      "Razorpay checkout with signature verification and webhook-based order reconciliation.",
      "Dockerized, with GitHub Actions CI/CD to AWS EC2, migrated from PM2 with zero downtime.",
    ],
    tech: ["Next.js", "React", "Node.js", "Express.js", "MySQL", "Docker", "GitHub Actions", "AWS EC2"],
    categories: ["Next.js", "Client Work", "DevOps"],
    live: "https://dineshpublication.com",
    liveLabel: "dineshpublication.com",
    badge: "Live",
  },
  {
    title: "GitMate",
    subtitle: "Developer matchmaking platform (MERN)",
    description:
      "A matchmaking platform for developers to discover peers and connect through request-based networking, with chat unlocked only between mutually connected users.",
    points: [
      "MongoDB schemas and indexed queries so the feed skips connected and ignored users without full-collection scans.",
      "REST API (Node.js, Express, JWT) plus a GraphQL layer (Apollo Server) that removes N+1 queries with DataLoader batching.",
      "Real-time chat with Socket.IO room-based routing, deployed on AWS EC2.",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "TypeScript", "GraphQL", "Socket.IO", "AWS EC2"],
    categories: ["MERN", "GraphQL", "Real-time"],
  },
];

export const education = [
  {
    school: "Samrat Ashok Technological Institute",
    degree: "Bachelor of Technology (B.Tech)",
    period: "2020 – 2024",
    score: "CGPA 7.67 / 10.00",
  },
];

// Not in the resume, so these sections stay hidden until filled in.
// achievements: [{ title: "...", text: "..." }]
// codingProfiles: [{ name: "LeetCode", url: "...", detail: "..." }]
export const achievements = [];
export const codingProfiles = [];

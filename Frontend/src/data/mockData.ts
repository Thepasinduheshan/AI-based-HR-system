/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Employee, Project } from '../types';

export const mockEmployees: Employee[] = [
  {
    id: "emp-001",
    name: "Alex Rivera",
    role: "Senior Full-Stack Engineer",
    skills: ["React", "TypeScript", "Node.js", "Express", "GraphQL", "PostgreSQL", "Tailwind CSS"],
    experienceYears: 8,
    availability: 100,
    status: "Available",
    avatar: "👨‍💻",
    email: "alex.rivera@stellarsoft.io",
    department: "Engineering",
    projects: ["Enterprise Portal", "Auth Migration"],
    bio: "Passionate full-stack specialist with a love for responsive web design, performance tuning, and elegant architecture. Former tech lead at a fintech startup.",
    joinedDate: "2022-03-15"
  },
  {
    id: "emp-002",
    name: "Jane Chen",
    role: "Lead Cloud Architect & DevOps",
    skills: ["AWS", "Terraform", "Docker", "Kubernetes", "CI/CD", "Node.js", "Python", "Redis"],
    experienceYears: 10,
    availability: 50,
    status: "Partially Allocated",
    avatar: "👩‍🚀",
    email: "jane.chen@stellarsoft.io",
    department: "Cloud Operations",
    projects: ["Project Horizon", "Security Overhaul"],
    bio: "AWS Certified Solution Architect Pro. Expert in infrastructure as code, containerized scaling solutions, and zero-downtime server setups.",
    joinedDate: "2021-08-10"
  },
  {
    id: "emp-003",
    name: "Sarah Jenkins",
    role: "Senior UI/UX Designer & Frontend",
    skills: ["Figma", "Design Systems", "React", "CSS Grid", "Motion", "A11y", "Tailwind CSS"],
    experienceYears: 6,
    availability: 100,
    status: "Available",
    avatar: "🎨",
    email: "sarah.j@stellarsoft.io",
    department: "Design & UX",
    projects: ["Rebrand 2025", "Design System V2"],
    bio: "Dual-hatted designer and frontend coder. Believes that high-performance web applications should also be breathtakingly gorgeous and accessible.",
    joinedDate: "2023-01-22"
  },
  {
    id: "emp-004",
    name: "Marcus Aurelius",
    role: "Senior Backend Developer",
    skills: ["Go", "gRPC", "PostgreSQL", "Redis", "Kafka", "Docker", "Distributed Systems"],
    experienceYears: 7,
    availability: 0,
    status: "Fully Allocated",
    avatar: "🦁",
    email: "marcus.a@stellarsoft.io",
    department: "Engineering",
    projects: ["Billing Pipeline", "Project Horizon"],
    bio: "Pragmatic systems programmer focused on building resilient backends, lightning-fast database indices, and high-throughput event streaming pipelines.",
    joinedDate: "2022-11-04"
  },
  {
    id: "emp-005",
    name: "Deepak Patel",
    role: "Data Scientist & AI Specialist",
    skills: ["Python", "TensorFlow", "PyTorch", "Pandas", "Scikit-Learn", "Groq API", "SQL"],
    experienceYears: 5,
    availability: 100,
    status: "Available",
    avatar: "🧠",
    email: "deepak.p@stellarsoft.io",
    department: "AI Research",
    projects: ["Predictive Analytics Pilot"],
    bio: "Focuses on incorporating large language models and machine learning pipelines into business productivity tools. Loves statistical visualization.",
    joinedDate: "2024-05-18"
  },
  {
    id: "emp-006",
    name: "Chloe Dupont",
    role: "Product Manager",
    skills: ["Agile/Scrum", "Product Roadmapping", "User Research", "Jira", "SQL", "Market Analysis"],
    experienceYears: 6,
    availability: 75,
    status: "Partially Allocated",
    avatar: "🧭",
    email: "chloe.dupont@stellarsoft.io",
    department: "Product Management",
    projects: ["Project Horizon", "Talent Roster App"],
    bio: "User-centric product manager focused on cutting through noise to deliver high-impact feature increments. Strong technical background with SQL.",
    joinedDate: "2023-07-01"
  },
  {
    id: "emp-007",
    name: "Tariq Mahmood",
    role: "Senior Mobile Engineer",
    skills: ["React Native", "Swift", "Kotlin", "TypeScript", "Redux", "App Store Release", "REST APIs"],
    experienceYears: 7,
    availability: 100,
    status: "Available",
    avatar: "📱",
    email: "tariq.m@stellarsoft.io",
    department: "Mobile Development",
    projects: ["Legacy iOS App Maintenance"],
    bio: "Specializes in cross-platform development with flawless native performance. Has launched over 15 apps on the iOS App Store and Google Play.",
    joinedDate: "2022-09-12"
  },
  {
    id: "emp-008",
    name: "Elena Rostova",
    role: "QA Automation Engineer",
    skills: ["Playwright", "Cypress", "Selenium", "Jest", "CI/CD GitHub Actions", "TypeScript", "Python"],
    experienceYears: 4,
    availability: 25,
    status: "Partially Allocated",
    avatar: "🔬",
    email: "elena.r@stellarsoft.io",
    department: "Quality Assurance",
    projects: ["Billing Pipeline", "Horizon E2E Test Suite"],
    bio: "Automator at heart. Believes that if a test has to be run manually more than twice, it should be automated. Fanatic about code coverage statistics.",
    joinedDate: "2023-10-15"
  },
  {
    id: "emp-009",
    name: "Jordan Vance",
    role: "Security Engineer",
    skills: ["Penetration Testing", "OAuth2", "OWASP Top 10", "SAML", "Network Security", "Go", "IAM"],
    experienceYears: 9,
    availability: 100,
    status: "Available",
    avatar: "🛡️",
    email: "jordan.v@stellarsoft.io",
    department: "Security",
    projects: ["Internal IAM Integration"],
    bio: "White-hat hacker with extensive experience securing commercial cloud SaaS architectures. Regularly runs workshops on secure coding conventions.",
    joinedDate: "2021-04-05"
  },
  {
    id: "emp-010",
    name: "Hana Tanaka",
    role: "Database Administrator & Data Engineer",
    skills: ["PostgreSQL", "MySQL", "DynamoDB", "SQL Tuning", "ETL Pipelines", "Python", "Data Warehousing"],
    experienceYears: 8,
    availability: 50,
    status: "Partially Allocated",
    avatar: "📊",
    email: "hana.t@stellarsoft.io",
    department: "Engineering",
    projects: ["Core DB Migration", "Billing Pipeline"],
    bio: "Expert in performance tuning complex queries, schema designs, and data replication setups. Loves optimizing slow JOIN queries.",
    joinedDate: "2020-11-20"
  }
];

export const mockProjects: Project[] = [
  {
    id: "proj-001",
    name: "Project Horizon",
    description: "Next-generation customer service dashboard with real-time analytics, serverless pipeline, and AI-powered chat translation.",
    techStack: ["React", "Node.js", "AWS", "Kubernetes", "Redis", "TypeScript", "Groq API"],
    status: "In Progress",
    teamSize: 5,
    timeline: "Jul 2026 - Dec 2026",
    requiredRoles: [
      "Lead Cloud Architect & DevOps",
      "Senior Backend Developer",
      "Product Manager",
      "Senior Full-Stack Engineer",
      "QA Automation Engineer"
    ],
    assignedEmployees: ["emp-002", "emp-004", "emp-006"],
    budget: "$250,000"
  },
  {
    id: "proj-002",
    name: "Billing Pipeline overhaul",
    description: "Migrating our core legacy transaction processor to an event-driven Go and Kafka microservice with automatic accounting logs.",
    techStack: ["Go", "Kafka", "PostgreSQL", "Docker", "gRPC", "Redis"],
    status: "In Progress",
    teamSize: 4,
    timeline: "May 2026 - Oct 2026",
    requiredRoles: [
      "Senior Backend Developer",
      "Database Administrator & Data Engineer",
      "QA Automation Engineer",
      "Security Engineer"
    ],
    assignedEmployees: ["emp-004", "emp-008", "emp-010"],
    budget: "$180,000"
  },
  {
    id: "proj-003",
    name: "Stellar Mobile Companion",
    description: "Creating a brand new React Native mobile app for client accounts, offline-first notifications, and secure bio-auth integrations.",
    techStack: ["React Native", "TypeScript", "iOS", "Android", "Redux", "OAuth2", "Node.js"],
    status: "Planning",
    teamSize: 4,
    timeline: "Sep 2026 - Feb 2027",
    requiredRoles: [
      "Senior Mobile Engineer",
      "Senior UI/UX Designer & Frontend",
      "Senior Full-Stack Engineer",
      "Security Engineer"
    ],
    assignedEmployees: [],
    budget: "$140,000"
  },
  {
    id: "proj-004",
    name: "AI Analytics Dashboard",
    description: "Developing an executive-level predictive sales and demand forecasting board that connects PyTorch models to an interactive graph interface.",
    techStack: ["Python", "PyTorch", "React", "D3.js", "Tailwind CSS", "FastAPI", "PostgreSQL"],
    status: "Planning",
    teamSize: 3,
    timeline: "Oct 2026 - Jan 2027",
    requiredRoles: [
      "Data Scientist & AI Specialist",
      "Senior UI/UX Designer & Frontend",
      "Senior Full-Stack Engineer"
    ],
    assignedEmployees: [],
    budget: "$110,000"
  }
];

export const searchEmployees = (query: string): Employee[] => {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) return mockEmployees;
  return mockEmployees.filter(emp => 
    emp.name.toLowerCase().includes(cleanQuery) ||
    emp.role.toLowerCase().includes(cleanQuery) ||
    emp.skills.some(skill => skill.toLowerCase().includes(cleanQuery)) ||
    emp.department.toLowerCase().includes(cleanQuery)
  );
};

export const searchProjects = (query: string): Project[] => {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) return mockProjects;
  return mockProjects.filter(p => 
    p.name.toLowerCase().includes(cleanQuery) ||
    p.description.toLowerCase().includes(cleanQuery) ||
    p.techStack.some(tech => tech.toLowerCase().includes(cleanQuery))
  );
};

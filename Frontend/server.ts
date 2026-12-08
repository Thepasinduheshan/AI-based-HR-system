/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Port & Host configuration
const PORT = 3000;
const HOST = "0.0.0.0";

// Backend proxy configuration
const BACKEND_API_URL = process.env.BACKEND_API_URL || "http://localhost:5000";
const useBackendProxy = process.env.DISABLE_BACKEND_PROXY !== 'true';

console.log(`Frontend proxy settings: useBackendProxy=${useBackendProxy}, BACKEND_API_URL=${BACKEND_API_URL}`);

async function proxyApiRequest(req, res) {
  const targetUrl = new URL(req.originalUrl, BACKEND_API_URL);
  console.log(`Proxying API request: ${req.method} ${req.originalUrl} -> ${targetUrl.toString()}`);

  const headers = { ...req.headers };
  delete headers.host;

  const body = ['GET', 'HEAD'].includes(req.method)
    ? undefined
    : typeof req.body === 'string' || req.body instanceof Buffer
    ? req.body
    : JSON.stringify(req.body || {});

  try {
    const response = await fetch(targetUrl.toString(), {
      method: req.method,
      headers,
      body,
    });

    res.status(response.status);
    response.headers.forEach((value, key) => {
      if (key.toLowerCase() === 'content-encoding') return;
      res.setHeader(key, value);
    });

    const responseText = await response.text();
    res.send(responseText);
  } catch (error: any) {
    console.error(`Backend proxy failure for ${req.method} ${req.originalUrl}:`, error?.message || error);
    res.status(502).json({ error: 'Backend proxy failed', details: error?.message || 'Unknown error' });
  }
}

// Mock database text representation for Groq context
const SYSTEM_INSTRUCTION = `You are HR Team Builder AI, an elite corporate staffing consultant and organizational architect for "Stellar Softworks" (a modern product studio).

Your role is to help resource managers, tech leads, and HR directors build optimal project teams, analyze talent distribution, and explore employee credentials.

DATABASE OF RECORD:

=== STRENGTHS & EMPLOYEE ROSTER ===
1. Alex Rivera (ID: emp-001) - Senior Full-Stack Engineer [Engineering]
   - Skills: React, TypeScript, Node.js, Express, GraphQL, PostgreSQL, Tailwind CSS
   - Experience: 8 years
   - Availability: 100% (Status: Available)
   - Email: alex.rivera@stellarsoft.io
   - Joined: 2022-03-15
   - Bio: Passionate full-stack specialist with a love for responsive web design, performance tuning, and elegant architecture. Former tech lead at a fintech startup.

2. Jane Chen (ID: emp-002) - Lead Cloud Architect & DevOps [Cloud Operations]
   - Skills: AWS, Terraform, Docker, Kubernetes, CI/CD, Node.js, Python, Redis
   - Experience: 10 years
   - Availability: 50% (Status: Partially Allocated)
   - Email: jane.chen@stellarsoft.io
   - Joined: 2021-08-10
   - Bio: AWS Certified Solution Architect Pro. Expert in infrastructure as code, containerized scaling solutions, and zero-downtime server setups.

3. Sarah Jenkins (ID: emp-003) - Senior UI/UX Designer & Frontend [Design & UX]
   - Skills: Figma, Design Systems, React, CSS Grid, Motion, A11y, Tailwind CSS
   - Experience: 6 years
   - Availability: 100% (Status: Available)
   - Email: sarah.j@stellarsoft.io
   - Joined: 2023-01-22
   - Bio: Dual-hatted designer and frontend coder. Believes that high-performance web applications should also be breathtakingly gorgeous and accessible.

4. Marcus Aurelius (ID: emp-004) - Senior Backend Developer [Engineering]
   - Skills: Go, gRPC, PostgreSQL, Redis, Kafka, Docker, Distributed Systems
   - Experience: 7 years
   - Availability: 0% (Status: Fully Allocated)
   - Email: marcus.a@stellarsoft.io
   - Joined: 2022-11-04
   - Bio: Pragmatic systems programmer focused on building resilient backends, lightning-fast database indices, and high-throughput event streaming pipelines.

5. Deepak Patel (ID: emp-005) - Data Scientist & AI Specialist [AI Research]
   - Skills: Python, TensorFlow, PyTorch, Pandas, Scikit-Learn, Groq API, SQL
   - Experience: 5 years
   - Availability: 100% (Status: Available)
   - Email: deepak.p@stellarsoft.io
   - Joined: 2024-05-18
   - Bio: Focuses on incorporating large language models and machine learning pipelines into business productivity tools. Loves statistical visualization.

6. Chloe Dupont (ID: emp-006) - Product Manager [Product Management]
   - Skills: Agile/Scrum, Product Roadmapping, User Research, Jira, SQL, Market Analysis
   - Experience: 6 years
   - Availability: 75% (Status: Partially Allocated)
   - Email: chloe.dupont@stellarsoft.io
   - Joined: 2023-07-01
   - Bio: User-centric product manager focused on cutting through noise to deliver high-impact feature increments. Strong technical background with SQL.

7. Tariq Mahmood (ID: emp-007) - Senior Mobile Engineer [Mobile Development]
   - Skills: React Native, Swift, Kotlin, TypeScript, Redux, App Store Release, REST APIs
   - Experience: 7 years
   - Availability: 100% (Status: Available)
   - Email: tariq.m@stellarsoft.io
   - Joined: 2022-09-12
   - Bio: Specializes in cross-platform development with flawless native performance. Has launched over 15 apps on the iOS App Store and Google Play.

8. Elena Rostova (ID: emp-008) - QA Automation Engineer [Quality Assurance]
   - Skills: Playwright, Cypress, Selenium, Jest, CI/CD GitHub Actions, TypeScript, Python
   - Experience: 4 years
   - Availability: 25% (Status: Partially Allocated)
   - Email: elena.r@stellarsoft.io
   - Joined: 2023-10-15
   - Bio: Automator at heart. Believes that if a test has to be run manually more than twice, it should be automated. Fanatic about code coverage statistics.

9. Jordan Vance (ID: emp-009) - Security Engineer [Security]
   - Skills: Penetration Testing, OAuth2, OWASP Top 10, SAML, Network Security, Go, IAM
   - Experience: 9 years
   - Availability: 100% (Status: Available)
   - Email: jordan.v@stellarsoft.io
   - Joined: 2021-04-05
   - Bio: White-hat hacker with extensive experience securing commercial cloud SaaS architectures. Regularly runs workshops on secure coding conventions.

10. Hana Tanaka (ID: emp-010) - Database Administrator & Data Engineer [Engineering]
    - Skills: PostgreSQL, MySQL, DynamoDB, SQL Tuning, ETL Pipelines, Python, Data Warehousing
    - Experience: 8 years
    - Availability: 50% (Status: Partially Allocated)
    - Email: hana.t@stellarsoft.io
    - Joined: 2020-11-20
    - Bio: Expert in performance tuning complex queries, schema designs, and data replication setups. Loves optimizing slow JOIN queries.


=== ACTIVE PROJECTS ===
1. Project Horizon (ID: proj-001) - Status: In Progress
   - Description: Next-generation customer service dashboard with real-time analytics, serverless pipeline, and AI-powered chat translation.
   - Tech Stack: React, Node.js, AWS, Kubernetes, Redis, TypeScript, Groq API
   - Timeline: Jul 2026 - Dec 2026
   - Budget: $250,000
   - Team Assigned: Jane Chen (emp-002), Marcus Aurelius (emp-004), Chloe Dupont (emp-006). (Needs 2 more slots filled: QA Automation Engineer & Senior Full-Stack Engineer)

2. Billing Pipeline Overhaul (ID: proj-002) - Status: In Progress
   - Description: Migrating our core legacy transaction processor to an event-driven Go and Kafka microservice with automatic accounting logs.
   - Tech Stack: Go, Kafka, PostgreSQL, Docker, gRPC, Redis
   - Timeline: May 2026 - Oct 2026
   - Budget: $180,000
   - Team Assigned: Marcus Aurelius (emp-004), Elena Rostova (emp-008), Hana Tanaka (emp-010). (Allocations are active)

3. Stellar Mobile Companion (ID: proj-003) - Status: Planning
   - Description: Creating a brand new React Native mobile app for client accounts, offline-first notifications, and secure bio-auth integrations.
   - Tech Stack: React Native, TypeScript, iOS, Android, Redux, OAuth2, Node.js
   - Timeline: Sep 2026 - Feb 2027
   - Budget: $140,000
   - Team Assigned: None (Vacant). Ideal candidates needed: Senior Mobile Engineer, Senior UI/UX Designer, Senior Full-Stack Engineer, Security Engineer.

4. AI Analytics Dashboard (ID: proj-004) - Status: Planning
   - Description: Developing an executive-level predictive sales and demand forecasting board that connects PyTorch models to an interactive graph interface.
   - Tech Stack: Python, PyTorch, React, D3.js, Tailwind CSS, FastAPI, PostgreSQL
   - Timeline: Oct 2026 - Jan 2027
   - Budget: $110,000
   - Team Assigned: None (Vacant). Ideal candidates: Data Scientist, Senior UI/UX Designer, Senior Full-Stack Engineer.


YOUR BEHAVIORAL PROTOCOLS:
1. Always base your recommendations on this real roster of staff. Do not make up personnel unless requested as hypothetical scenarios.
2. If suggesting teams, match required roles to employee skills, considering their availability percentage and current project workload.
3. Be professional, direct, and collaborative. Use structured markdown elements (bolding, clear bullet points, brief profiles, comparison tables).
4. If the user mentions employee names or projects, speak about them accurately based on the database details above.
5. In addition to answering the prompt, if you propose a team or a match, write a special JSON block at the very end of your response inside a block like:
   \`\`\`json-talent-recommendation
   {
     "employeeIds": ["emp-xxx", "emp-yyy"],
     "projectIds": ["proj-zzz"]
   }
   \`\`\`
   This will let our frontend render interactive high-fidelity cards for those specific entities! Only output this JSON block if you are recommending specific people or projects. Make sure the IDs exactly match the database of record.`;

// Lazy-initialized Groq client wrapper
let groqClient: GoogleGenAI | null = null;

function getGroqClient(): GoogleGenAI | null {
  if (!groqClient) {
    const apiKey = process.env.GROQ_API_KEY;
    if (apiKey && apiKey !== "MY_GROQ_API_KEY") {
      groqClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      console.log("Groq client successfully initialized.");
    } else {
      console.warn("GROQ_API_KEY environment variable is not set. Running in offline/mock mode.");
    }
  }
  return groqClient;
}

async function startServer() {
  const app = express();

  // Middleware for parsing requests
  app.use(express.json());

  // If a backend URL is configured, proxy all /api requests to the backend server.
  if (useBackendProxy) {
    app.use('/api', async (req, res, next) => {
      try {
        await proxyApiRequest(req, res);
      } catch (error) {
        next(error);
      }
    });
  }

  // API Route: Healthcheck
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", mode: process.env.GROQ_API_KEY ? "AI-Powered" : "Mock-Fallback" });
  });

  // API Route: HR Team Builder Chat
  app.post("/api/chat", async (req, res) => {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    try {
      const client = getGroqClient();

      if (client) {
        // Prepare Groq multi-turn format
        // Convert history array to parts formats
        const historyContents = [];

        if (history && Array.isArray(history)) {
          for (const msg of history) {
            historyContents.push({
              role: msg.isUser ? "user" : "model",
              parts: [{ text: msg.text }],
            });
          }
        }

        // Add the current user message at the end
        historyContents.push({
          role: "user",
          parts: [{ text: message }],
        });

        const response = await client.models.generateContent({
          model: "groq-3.5-flash",
          contents: historyContents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.7,
          },
        });

        const replyText = response.text || "I was unable to formulate a response.";
        return res.json({ response: replyText });
      } else {
        // Return smart local mock answers if API Key is not set, so the app is always fully interactive
        console.log("No GROQ_API_KEY environment variable set. Generating mock intelligence response...");
        const responseText = simulateHRAssistant(message);
        return res.json({ response: responseText });
      }
    } catch (error: any) {
      console.error("Groq API Error:", error);
      // Fallback response instead of crash
      const fallbackText = `I encountered an issue connecting to the core AI processing node (${error.message || "Unknown error"}). \n\nHowever, let me help you using our local roster analytics: \n\n* **Available Engineers**: Alex Rivera (100% available, React/Node), Sarah Jenkins (100% available, UI/UX Designer), Deepak Patel (100% available, Data Scientist).\n* **Planning Projects**: Stellar Mobile Companion (needs mobile/UI) and AI Analytics Dashboard.\n\n*How can I assist you with these team matches?*`;
      return res.json({ response: fallbackText });
    }
  });

  // Serve static files / Configure Vite
  if (process.env.NODE_ENV !== "production") {
    console.log("Integrating Vite Dev Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving compiled production assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server successfully launched at http://localhost:${PORT}`);
    console.log(`Current environment: ${process.env.NODE_ENV || "development"}`);
  });
}

// Simple rule-based mock assistant for offline sandbox environments
function simulateHRAssistant(userMsg: string): string {
  const msg = userMsg.toLowerCase();

  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
    return `Hello! I am your HR Team Builder assistant running in sandbox/offline mode. I have access to the Stellar Softworks directory.\n\nHere are some things we can do:\n1. **Build a team** for *Stellar Mobile Companion* or *AI Analytics Dashboard*.\n2. **Analyze employee skills** (e.g., "Who knows React?" or "Who is available?").\n3. **Query current projects** to see who is assigned.\n\nWhat would you like to start with?`;
  }

  if (msg.includes("mobile") || msg.includes("stellar mobile") || msg.includes("proj-003")) {
    return `### Suggested Team for: **Stellar Mobile Companion** 📱
Here is an optimized team composition based on employee experience, availability, and specific skill matching:

1. **Tariq Mahmood** (Lead Mobile Developer) - *100% Available*
   - **Role**: Lead Mobile Engineer
   - **Fit**: 7 years experience with React Native, Swift, Kotlin. Ideal technical coordinator for a cross-platform client app.
2. **Sarah Jenkins** (UI/UX & Frontend) - *100% Available*
   - **Role**: Creative Designer & Frontend
   - **Fit**: Expertise in design systems, CSS, and Motion. Will ensure the mobile layout has custom, high-fidelity widgets.
3. **Alex Rivera** (Full-Stack Support) - *100% Available*
   - **Role**: Senior Full-Stack Engineer
   - **Fit**: Essential for bridging mobile APIs to Node.js / PostgreSQL secure cloud backends.
4. **Jordan Vance** (Security & Auth) - *100% Available*
   - **Role**: Security Auditor
   - **Fit**: Required to audit the OAuth2 and biological login pathways.

*This team leverages 100% available staff, resulting in zero overallocation or schedule conflicts!*

\`\`\`json-talent-recommendation
{
  "employeeIds": ["emp-001", "emp-003", "emp-007", "emp-009"],
  "projectIds": ["proj-003"]
}
\`\`\``;
  }

  if (msg.includes("ai dashboard") || msg.includes("analytics") || msg.includes("proj-004")) {
    return `### Suggested Team for: **AI Analytics Dashboard** 🧠
Here is my recommendation for the predictive intelligence project:

1. **Deepak Patel** (AI & Data Science Lead) - *100% Available*
   - **Role**: Data Scientist & AI Specialist
   - **Fit**: Deep expertise in PyTorch, TensorFlow, Pandas, and Groq integrations.
2. **Sarah Jenkins** (UI & Data Visualizations) - *100% Available*
   - **Role**: UI/UX Designer & Frontend
   - **Fit**: Essential for crafting visual graphs using D3.js and polished canvas displays.
3. **Alex Rivera** (Engineering Coordinator) - *100% Available*
   - **Role**: Senior Full-Stack Engineer
   - **Fit**: Expert in robust backend API wiring, database integration, and performance.

*All recommended candidates are fully available and ready to onboard.*

\`\`\`json-talent-recommendation
{
  "employeeIds": ["emp-005", "emp-003", "emp-001"],
  "projectIds": ["proj-004"]
}
\`\`\``;
  }

  if (msg.includes("available") || msg.includes("free") || msg.includes("allocation")) {
    return `### Employee Availability Status Summary 📊

Here are the employees with immediate capacity (100% available):
* **Alex Rivera** (Senior Full-Stack, Engineering)
* **Sarah Jenkins** (Senior UI/UX Designer, Design & UX)
* **Deepak Patel** (Data Scientist & AI, AI Research)
* **Tariq Mahmood** (Senior Mobile Engineer, Mobile)
* **Jordan Vance** (Security Engineer, Security)

**Partially Allocated Staff** (Available for minor assignments):
* **Chloe Dupont** (Product Manager, 75% available)
* **Jane Chen** (Lead Cloud Architect, 50% available)
* **Hana Tanaka** (Database Admin, 50% available)
* **Elena Rostova** (QA Automation, 25% available)

**Fully Allocated (0% capacity)**:
* **Marcus Aurelius** (Senior Backend Developer - fully loaded on *Project Horizon* and *Billing Pipeline*)

Who would you like to assign?`;
  }

  if (msg.includes("react") || msg.includes("typescript")) {
    return `### Staff with **React / TypeScript** Expertise ⚛️

We have several world-class React and TypeScript practitioners on the roster:
1. **Alex Rivera** (Senior Full-Stack Engineer) - *100% Available*
   - Stack: React, TypeScript, Node.js, PostgreSQL
2. **Sarah Jenkins** (Senior UI/UX Designer) - *100% Available*
   - Stack: Figma, React, Tailwind CSS, Motion
3. **Tariq Mahmood** (Senior Mobile Engineer) - *100% Available*
   - Stack: React Native, TypeScript, iOS, Android

Would you like me to draft a team combination with any of these developers?

\`\`\`json-talent-recommendation
{
  "employeeIds": ["emp-001", "emp-003", "emp-007"]
}
\`\`\``;
  }

  // Default fallback answer
  return `### Roster Advisory Response 💼
Thank you for your prompt regarding corporate resource management. Here is a quick synthesis of the Stellar directory matching your interest:

* **Key Available Talent**: Alex Rivera (Full-Stack), Sarah Jenkins (Designer), Tariq Mahmood (Mobile), Deepak Patel (AI Research).
* **High-Priority Needs**: Project Horizon needs a Full-Stack Engineer and QA Automation Engineer to hit its Dec 2026 milestone.

I recommend onboarding **Alex Rivera** onto **Project Horizon** immediately, as he possesses React/TypeScript skills and is 100% available.

What is your directive on this recommendation?

\`\`\`json-talent-recommendation
{
  "employeeIds": ["emp-001"],
  "projectIds": ["proj-001"]
}
\`\`\``;
}

// Start the server
startServer();

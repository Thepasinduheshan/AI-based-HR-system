# HR Team Builder AI

An AI agent that manages an HR database through plain-English chat. Ask it to find people with the right skills, start a project, build a balanced team and plan the work, and it reads and writes the MongoDB database for you.

A team project.

## What it can do

- **Find people:** search employees by skill and current workload, so busy people are not overloaded.
- **Run projects:** create and update projects with required skills and a budget, and check a project's status.
- **Build teams:** propose a team for a project, assign it, and remove members.
- **Plan work:** generate tasks for a project, assign them, and update their status.
- **Manage staff:** add, update, list and delete employees.

Example: *"Create a project called Payments Revamp that needs React and Node.js, then propose a team of three people who are under 60% workload."*

## How it works

```
React chat UI  ──/api──▶  Express API  ──▶  LangGraph ReAct agent  ──▶  16 typed tools  ──▶  MongoDB
 (Frontend)               (Backend/server.js)  (Groq LLM)               (Zod schemas)       (Mongoose)
```

- The agent is a LangGraph ReAct agent. The LLM decides which tool to call, the tool runs a real database query, and the result goes back to the model until the request is done.
- Each tool has a Zod schema, so the model can only call it with valid arguments.
- Conversation memory is kept per chat thread, so follow-up questions work.
- The frontend server proxies every `/api` request to the backend.

Agent tools: `find_employees`, `list_employees`, `add_employee`, `update_employee`, `delete_employee`, `create_project`, `update_project`, `list_projects`, `get_project_status`, `propose_team`, `assign_team`, `remove_team_member`, `generate_tasks`, `assign_task`, `update_task_status`, `delete_task`.

## Tech

Node.js, Express, LangChain, LangGraph, Groq, Zod, MongoDB with Mongoose; React, TypeScript, Vite and Tailwind on the frontend.

## Run it locally

You need Node.js 18+, a MongoDB database and a Groq API key.

```bash
# Backend
cd Backend
cp .env.example .env        # then set MONGODB_URI and GROQ_API_KEY
npm install
npm run init-db             # loads sample employees and projects
npm run dev                 # API on http://localhost:5000

# Frontend (second terminal)
cd Frontend
npm install
BACKEND_API_URL=http://localhost:5000 npm run dev
```

You can also chat with the agent in the terminal: `cd Backend && npm run agent`.

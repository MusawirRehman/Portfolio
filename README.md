# 🚀 Musawir Rehman — Full Stack Developer Portfolio & AI Assistant

A modern, production-ready, full-stack portfolio application engineered by **Musawir Rehman**, a dedicated **Full Stack Developer** with **6+ months of hands-on practical software house experience at LiveTalk Software House**. 

The portfolio showcases deep competence in **HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB (Mongoose ODM), and relational SQL databases**, combined with an **autonomous Agentic AI Portfolio Assistant**.

---

## 👨‍💻 Developer Profile

* **Developer:** Musawir Rehman
* **Title:** Full Stack Developer & AI Learner
* **Industry Experience:** **6+ Months Practical Experience at LiveTalk Software House**
* **Direct Email:** [musawirrehman0808@gmail.com](mailto:musawirrehman0808@gmail.com)
* **GitHub Profile:** [https://github.com/MusawirRehman](https://github.com/MusawirRehman)
* **LinkedIn:** [https://www.linkedin.com/in/musawir-rehman/](https://www.linkedin.com/in/musawir-rehman/)
* **Availability:** Open for Full-Time Roles, Remote Engineering & High-Impact Web Applications

---

## 🛠️ Complete Technology Stack

### 1. Frontend Architecture (`/frontend`)
* **React 19:** Modern functional component architecture, custom hooks, and concurrent features.
* **Vite 8:** Lightning-fast HMR (Hot Module Replacement) and optimized production bundler.
* **Tailwind CSS v4:** Zero-runtime utility classes, responsive grid systems, futuristic dark neon theme, and fluid animations.
* **Axios:** Robust HTTP client configured with proxying, error boundaries, and centralized API services.
* **Lucide React & Custom Icons:** Clean SVG icons for tech stacks, navigation, and developer socials.
* **Canvas Confetti:** Interactive celebratory visual effects upon successful contact message submission.

### 2. Backend Architecture (`/backend`)
* **Node.js & Express.js:** Modular RESTful API server with clean separation of concerns (`routes/`, `controllers/`, `models/`, `config/`).
* **Security & Reliability:**
  * **Helmet:** Secure HTTP response headers.
  * **CORS:** Cross-Origin Resource Sharing security.
  * **Morgan:** Real-time HTTP request logging.
  * **Centralized Error Handling:** Uniform JSON error structures.
* **Nodemailer (SMTP Mailer):** Real-time email dispatch directly forwarding contact form submissions to `musawirrehman0808@gmail.com`.

### 3. Databases & Persistence
* **MongoDB & Mongoose ODM (Primary in Full-Stack Projects):**
  * Schema modeling with strict validation, indexes, and virtuals (`Project.js`, `Contact.js`, `Profile.js`, `Skill.js`).
  * Seamless auto-reconnect fallback for resilience.
* **SQL (MySQL / PostgreSQL):**
  * Practical understanding of relational tables, foreign key constraints, ACID compliance, and query optimizations.

### 4. 🤖 Agentic AI Assistant
* **Intelligent Conversational Representative:**
  * Answers technical coding questions in depth (e.g., *React State*, *Props*, *Hooks*, *Lifecycle*, *REST APIs*, *MongoDB vs SQL*).
  * Explains how these concepts are specifically utilized inside Musawir's portfolio code.
  * Handles interactive site navigation (e.g., *"contact page py jao"* smoothly triggers navigation to the Contact form).
  * Supports dual modes:
    1. **Live Cloud LLM:** Configure `GEMINI_API_KEY` or `OPENAI_API_KEY` in `backend/.env` for open-ended questions.
    2. **Local portfolio answers:** Without a provider key, the assistant answers supported portfolio/project questions and clearly reports when it cannot answer; it does not fabricate a response.

---

## 📁 Directory & Folder Structure

```
Updated Portfolio/
├── package.json              # Root monorepo scripts (dev, build, test, seed)
├── README.md                 # Complete project documentation
│
├── frontend/                 # Client Application (React 19 + Vite + Tailwind CSS v4)
│   ├── public/
│   │   ├── profile.jpg       # Musawir Rehman portrait photo
│   │   └── vite.svg
│   ├── src/
│   │   ├── assets/           # Local assets
│   │   ├── components/
│   │   │   ├── Navbar.jsx    # Responsive navigation bar with status indicator
│   │   │   ├── Hero.jsx      # Compact single-line Hero with portrait & LiveTalk badge
│   │   │   ├── About.jsx     # LiveTalk experience spotlight & core pillars
│   │   │   ├── Skills.jsx    # 5 Minimized category cards (Frontend, Backend, DB, AI, Tools)
│   │   │   ├── Projects.jsx  # Real projects showcase with live filtering & search
│   │   │   ├── AddProjectModal.jsx # Direct MongoDB project creation modal
│   │   │   ├── ProjectModal.jsx    # Detailed project inspection modal
│   │   │   ├── Contact.jsx   # Contact form with SMTP email & confetti trigger
│   │   │   ├── Footer.jsx    # Footer with quick links & copyright
│   │   │   ├── AgentChatDrawer.jsx # Slide-out AI Assistant with smart reasoning & navigation
│   │   │   └── Icons.jsx     # Reusable SVG Icons (Github, Linkedin)
│   │   ├── services/
│   │   │   ├── api.js        # Axios API client connecting to /api
│   │   │   └── fallbackData.js # Client-side resilience data
│   │   ├── App.jsx           # Main application shell & state orchestration
│   │   ├── index.css         # Global styling & custom animations
│   │   └── main.jsx          # React DOM entry point
│   ├── package.json
│   └── vite.config.js        # Vite config with backend proxy on port 5000
│
└── backend/                  # Server Application (Node.js + Express + MongoDB)
    ├── config/
    │   └── db.js             # Mongoose connection & resilience handler
    ├── controllers/
    │   ├── agentController.js   # AI Agent controller with smart reasoning & Gemini/OpenAI
    │   ├── contactController.js # Contact form handler with Nodemailer SMTP dispatch
    │   ├── profileController.js # Profile endpoint handler
    │   ├── projectController.js # CRUD endpoints for MongoDB projects
    │   └── skillController.js   # Skills endpoint handler
    ├── models/
    │   ├── Admin.js          # Separate admin account with scrypt password hash
    │   ├── Contact.js        # Mongoose contact inquiry schema
    │   ├── Profile.js        # Mongoose developer profile schema
    │   ├── Project.js        # Mongoose portfolio project schema
    │   └── Skill.js          # Mongoose skill matrix schema
    ├── routes/
    │   ├── agentRoutes.js    # POST /api/agent/chat
    │   ├── contactRoutes.js  # POST /api/contact, GET /api/contact
    │   ├── profileRoutes.js  # GET /api/profile, PUT /api/profile
    │   ├── projectRoutes.js  # GET /api/projects, POST /api/projects, DELETE /api/projects/:id
    │   └── skillRoutes.js    # GET /api/skills
    ├── seed/
    │   ├── seed.js           # Database seeder script
    │   └── seedData.js       # Seed datasets (Profile, Skills, Projects)
    ├── scripts/
    │   └── createAdmin.js    # Create/update admin account in MongoDB
    ├── tests/
    │   └── api.test.js       # Automated API regression tests
    ├── .env.example          # Safe template; copy locally to .env
    ├── package.json
    └── server.js             # Express application entry point
```

---

## ⚡ Quick Start & Setup Guide

### GitHub & Secret Safety
* The root `.gitignore` excludes environment files, local credentials, private keys, dependencies, and generated build output.
* Commit `backend/.env.example` as a template, but never commit `backend/.env` or paste secret values into source files.
* If a secret has ever been committed or shared, rotate it; adding it to `.gitignore` does not remove it from Git history.

### Vercel Services Deployment
* Import the repository with its root directory set to the repository root so Vercel reads `vercel.json`.
* The `frontend` service serves all non-API paths; the `backend` service receives `/api/*`.
* Add `MONGODB_URI`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` in Vercel project environment settings. Without MongoDB, the in-memory fallback is not persistent across serverless invocations.
* Add `GEMINI_API_KEY` or `OPENAI_API_KEY` for open-ended AI responses. SMTP variables are optional and only needed for automatic contact email delivery.
* No service binding is configured: browser requests use the same-domain `/api` rewrite, and the backend has no server-side calls to another project service.
* For local multi-service testing, use `npx vercel@latest dev` (Vercel CLI 47.0.5 or later).

### Prerequisites
* **Node.js** v18+ installed.
* **MongoDB** (optional for persistent storage; without it, the API uses in-memory fallback data).

### 1. Installation
Clone or navigate to the repository:
```bash
cd "c:\Users\Musawir\OneDrive\Desktop\Portfolio"
```

Install backend dependencies:
```bash
cd backend && npm install && cd ..
```

Install frontend dependencies:
```bash
cd frontend && npm install && cd ..
```

### 2. Configure Environment Variables (`backend/.env`)
Create or edit `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio_db

# Optional Live LLM APIs (leave empty for supported portfolio-grounded local answers)
GEMINI_API_KEY=
OPENAI_API_KEY=

# Admin account: choose a unique password with at least 12 characters
ADMIN_USERNAME=portfolio-admin
ADMIN_PASSWORD=replace_with_your_private_password_at_least_12_chars
# Generate a session signing secret with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
ADMIN_SESSION_SECRET=paste_a_private_random_secret_at_least_32_chars

# Optional SMTP Configuration (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=musawirrehman0808@gmail.com
SMTP_PASS=your-gmail-app-password
CONTACT_RECEIVER_EMAIL=musawirrehman0808@gmail.com
```

Create or update the admin record in MongoDB; only a password hash is stored in the `admins` collection:
```bash
npm --prefix backend run admin:create
```

Admin password login issues a short-lived bearer token. Project create/delete requests require that token; they do not send or store the raw password in the browser.

### 3. Run Development Servers
From the root directory:
```bash
# Starts both Backend (Port 5000) and Frontend (Port 3000) concurrently
npm run dev
```

Or run individually:
* **Backend:** `npm run backend` (Runs on `http://localhost:5000`)
* **Frontend:** `npm run frontend` (Runs on `http://localhost:3000`)

---

## 🧪 Automated Testing & Production Build

### Run API Test Suite
Run the backend API regression suite covering authentication, contact validation, project search, and AI assistant responses:
```bash
npm test
```
The test command reports the current passed/failed counts.

### Build for Production
To build an optimized production bundle:
```bash
npm run build
```
Generates minified, high-performance static output in `frontend/dist/`.

### Seed the Database
To populate MongoDB with initial developer profile and skills:
```bash
npm run seed
```

---

## 📡 REST API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Server uptime & MongoDB connection health check |
| `GET` | `/api/profile` | Fetches Musawir Rehman's profile details & social links |
| `PUT` | `/api/profile` | Updates profile data (Admin) |
| `GET` | `/api/skills` | Fetches technical skills (grouped or flat array) |
| `POST` | `/api/skills` | **Admin Only** (`Authorization: Bearer <token>`): Adds a skill |
| `GET` | `/api/projects` | Public: Fetches Musawir's portfolio projects as cards (with optional `category` & `search`) |
| `POST` | `/api/projects` | **Admin Only** (`Authorization: Bearer <token>`): Adds a new project to MongoDB |
| `DELETE` | `/api/projects/:idOrSlug` | **Admin Only** (`Authorization: Bearer <token>`): Deletes a project |
| `POST` | `/api/admin/login` | Verifies the hashed Admin password and issues an 8-hour session token |
| `POST` | `/api/contact` | Submits contact message, saves to MongoDB, & dispatches SMTP email |
| `GET` | `/api/contact` | **Admin Only** (`Authorization: Bearer <token>`): Fetches contact inquiries |
| `POST` | `/api/agent/chat` | AI Portfolio Assistant reasoning endpoint (returns reply, navigation, suggestions) |

---

## 📬 Contact & Connect

* **Full Name:** Musawir Rehman
* **Email:** [musawirrehman0808@gmail.com](mailto:musawirrehman0808@gmail.com)
* **GitHub:** [https://github.com/MusawirRehman](https://github.com/MusawirRehman)
* **Experience:** 6+ Months at LiveTalk Software House

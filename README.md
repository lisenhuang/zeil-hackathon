# 🚀 Zeil Hackathon Frontend (Group 6)

👩‍💻 Authors: 
- Frontend: Lisen Huang (Eason)
- Backend: Leo Chu (https://github.com/lechu9122/ZeilHackathon)

Frontend is automatically deployed to <https://zeil-hackathon.vercel.app>. This Next.js application powers the Zeil Hackathon recruitment experience, showcasing candidate and recruiter flows while we iterate on product ideas in real time.

## ✨ Features
- 🔁 Role-aware workspace with instant switching between candidate and recruiter dashboards.
- 📋 Job discovery, application flows, transcript verification, and applicant review screens powered by shadcn/ui components.
- 🎥 Built-in video recording, assessment timer, and mock data pipelines for rapid prototyping.
- 🌗 Light/dark theme toggle plus responsive layouts optimized for desktop, tablet, and mobile breakpoints.
- ⚙️ CI/CD pipeline automatically deploys every change to Vercel, keeping the demo environment always up to date.

## 🛠️ Getting Started

### Prerequisites
- Node.js ≥ 18.18
- [pnpm](https://pnpm.io/) (used for all scripts and dependency management)

### Installation
```bash
pnpm install
```

### Run the development server
```bash
pnpm dev
```

Open <http://localhost:3000> to view the app. The mock authentication flow stores session data in `sessionStorage`, so use the login or register form to enter the experience.

### Additional scripts
```bash
pnpm lint   # Run ESLint over the codebase
pnpm build  # Create an optimized production build
```

## 🗂️ Project Structure
```
frontend/
├── public/                 # Static assets (logos, mock resume/video files)
├── src/
│   ├── app/                # Next.js App Router routes
│   │   ├── jobs/…          # Job listings, apply flow, and applicant review
│   │   ├── critical-thinking-test/
│   │   ├── video-recording/
│   │   ├── transcript-confirmation/
│   │   ├── login/, register/
│   │   └── page.tsx        # Authenticated home dashboard
│   ├── components/         # Shared UI components (shadcn/ui + custom wrappers)
│   ├── lib/                # Utilities and helper functions
│   └── config/             # Frontend configuration (API base URLs, etc.)
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

## 🚢 Deployment

Changes merged into the main branch trigger our CI/CD pipeline, which lint-builds the project and publishes the frontend automatically to Vercel. This keeps the hackathon demo environment synced with the latest iteration without manual steps.

## 🔗 Related Repositories

- Backend services: <https://github.com/lechu9122/ZeilHackathon>

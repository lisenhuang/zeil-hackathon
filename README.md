# 🚀 Zeil Hackathon Frontend (Group 6)

## 👥 Team Roles

- **Lisen Huang** – Frontend engineering, interaction design.
- **Leo Chu** – Backend services & integrations (see linked repo below).

Automatically deployed to **Vercel** at <https://zeil-hackathon.vercel.app>. This repository contains the Next.js prototype that demonstrates the Zeil hiring experience for both recruiters and candidates during the hackathon.

🎥 Intro Video: https://zeil-hackathon.vercel.app/video.mp4  
[![Zeil video preview](https://zeil-hackathon.vercel.app/video-preview.jpg)](https://zeil-hackathon.vercel.app/video.mp4)

📱 Scan to preview on mobile  
![Zeil mobile preview](https://zeil-hackathon.vercel.app/qr-code.png)

## ⚡ Quick Start

### Prerequisites

- Node.js v22
- [pnpm](https://pnpm.io/) (required for all commands)

### Install

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

Open <http://localhost:3000>. Authentication is mocked via `sessionStorage`—use any credentials on the login or register pages.

Example login for demos:

- Email: `Eason@test.com`
- Password: `123456`

### Additional scripts

```bash
pnpm lint   # eslint --max-warnings=0
pnpm build  # next build --turbopack
```

## ✨ Features

- 🔁 Role-aware workspace with instant switching between candidate and recruiter dashboards.
- 📋 Job discovery, transcript verification, application flows, and applicant review powered by shadcn/ui components.
- 🎥 Built-in video recorder, 30-minute critical thinking assessment, and AI-driven role description generator.
- 🧠 AI-seeded critical thinking test questions so every session evaluates judgment with fresh scenarios.
- 🌗 Light/dark theme toggle plus responsive layouts optimized for desktop, tablet, and mobile.
- 🔔 Mock notifications, session-aware login, and dropdown profile actions.
- ⚙️ CI/CD pipeline auto-builds on Vercel so every merge is instantly demoable.

## 🛠️ Tech Stack

- Next.js 15 (App Router) + React 19
- TypeScript, Tailwind CSS, shadcn/ui, lucide-react icons
- pnpm package manager with Turbopack dev server
- Vercel for hosting & CI/CD

## 🚀 Deployment

Git pushes to the main hackathon branch trigger Vercel to lint, type-check, build, and deploy the frontend automatically. No manual steps are required to refresh the demo environment.

## 🗂️ Project Structure

```
frontend/
├── public/                         # Static assets (logos, mock CV/video files)
│   ├── mock-cv.pdf
│   ├── mock-introduction.mp4
│   └── zeil-logo.svg
├── src/
│   ├── app/
│   │   ├── config/
│   │   │   └── api.ts              # API base URL placeholder
│   │   ├── critical-thinking-test/page.tsx
│   │   ├── jobs/
│   │   │   ├── new/page.tsx
│   │   │   └── [jobId]/
│   │   │       ├── page.tsx
│   │   │       ├── apply/page.tsx
│   │   │       └── applicants/[applicantId]/page.tsx
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── transcript-confirmation/page.tsx
│   │   ├── video-recording/page.tsx
│   │   └── page.tsx                # Authenticated dashboard with role switching
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── candidate-overview.tsx
│   │   │   └── recruiter-overview.tsx
│   │   ├── logo-home-link.tsx
│   │   ├── theme-toggle.tsx
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── radio-group.tsx
│   │       └── textarea.tsx
│   ├── lib/
│   │   └── utils.ts
│   └── globals.css / layout.tsx    # Global styles & root layout
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

## 🧭 How It Works

- **Candidate flow**: Login/register (mock session), browse roles with stage filters, complete assessments, record introductions, and manage transcript verification. Applications display match percentages and route to `/jobs/{jobId}` or apply flows.
- **Recruiter flow**: Dashboard surfaces “hire-ready” applicants, video playback, transcript previews, and decision logging. Recruiters can publish new roles via `/jobs/new` with AI-assisted descriptions.
- **AI assist**: Role creation form accepts a natural language prompt and injects mock AI output into summary/requirements/responsibilities fields.
- **Session & theming**: User data stored in `sessionStorage`; Theme toggle and Zeil-branded gradients keep the UI consistent across pages.

## 🔗 Related Repositories

- Backend services: <https://github.com/lechu9122/ZeilHackathon>

# My IT Stack

Modern developer portfolio for a sysadmin, IT support specialist and home-lab enthusiast.

## Overview

`My IT Stack` is a polished Next.js 15 portfolio that presents infrastructure work like an admin dashboard. It combines:

- landing page with premium hero section
- live infrastructure dashboard
- Docker service status page
- GitHub activity dashboard
- skills and certifications
- home lab architecture overview
- contact page with terminal-style widget
- dark-mode-first glassmorphism UI
- bilingual content support in English and Hungarian

## Screenshots

Add your screenshots here:

- `./docs/screenshots/home.png`
- `./docs/screenshots/dashboard.png`
- `./docs/screenshots/docker.png`
- `./docs/screenshots/github.png`
- `./docs/screenshots/architecture.png`
- `./docs/screenshots/contact.png`

## Architecture

```text
app/
  api/            Next.js route handlers with mock/demo responses
  dashboard/      Live infrastructure dashboard
  docker/         Container service view
  github/         Activity and repo insights
  skills/         Skills, certifications and timeline
  architecture/   Home lab topology overview
  contact/        Contact form and terminal widget
components/       Reusable UI and dashboard modules
lib/              Mock data, translations and utilities
```

## Features

- Premium SaaS-style dark dashboard design
- Glassmorphism cards and smooth motion
- Responsive layout for mobile, tablet and desktop
- Recharts-powered charts
- Mock API routes for demo mode
- Command palette
- Realtime clock in the top bar
- Loading skeletons and empty states
- Docker-ready deployment
- Hungarian and English content support

## Requirements

- Node.js 20+
- Docker and Docker Compose

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy the example file:

```bash
cp .env.example .env
```

Key variables:

- `DEMO_MODE` enables mock/demo data
- `NEXT_PUBLIC_RESUME_URL` points to your CV
- `NEXT_PUBLIC_GITHUB_USERNAME` can be used for live integrations later
- `NEXT_PUBLIC_LINKEDIN_URL` sets the LinkedIn button

## Docker deployment

Build and run with:

```bash
docker compose up -d
```

The app will be available on port `3000`.

## Production notes

- The current API layer returns mock data by default.
- Real metrics can be wired into the same routes later without changing the UI.
- Replace the resume link and social URLs with your own profile information.

## Roadmap

- Live Prometheus or node-exporter integration
- Real GitHub API integration with caching
- Form submission storage and email delivery
- Theme variants for lighter recruiter views
- Authentication-protected admin sections

## Magyar összefoglaló

Ez a projekt egy modern, admin dashboard jellegű portfólió. A cél az volt, hogy azonnal látszódjon: a tulajdonos valóban üzemeltet, monitoroz és automatizál infrastruktúrát.

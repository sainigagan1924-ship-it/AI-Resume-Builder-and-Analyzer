# AI Resume Builder & Analyzer

A premium full-stack resume platform built with React, Vite, Tailwind CSS, Framer Motion, Redux Toolkit, Express, MongoDB, Mongoose, JWT, Multer, PDF parsing, OpenAI-ready AI services, Recharts, and export endpoints.

## Features

- Resume builder with live preview, template switching, section controls, autosave-ready state, and version history UI
- Five templates: Minimal, Modern, Professional, Corporate, Creative
- ATS resume analyzer with PDF upload support, scoring, missing sections, strengths, weaknesses, suggestions, and progress visuals
- Job description matcher with keyword gap analysis and recommendations
- AI assistant for summaries, bullet rewrites, grammar, achievements, projects, skills, ATS optimization, cover letters, LinkedIn optimization, and interview questions
- Dashboard analytics with ATS history, resume quality, skill distribution, quick actions, and recent activity
- JWT auth APIs, protected frontend routes, profile, settings, QR share, export to PDF/DOCX

## Project Structure

```txt
client/   React + Vite app
server/   Express API, MongoDB models, AI/PDF/export services
```

## Quick Start

```bash
npm run install:all
cp server/.env.example server/.env
cp client/.env.example client/.env
npm run dev
```

Open `http://127.0.0.1:5173`.

## Environment

`server/.env`

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ai-resume-builder
JWT_SECRET=replace-with-a-long-random-secret
OPENAI_API_KEY=
CLIENT_ORIGIN=http://127.0.0.1:5173
```

If `OPENAI_API_KEY` is empty, AI endpoints return deterministic demo-quality responses. If MongoDB is unavailable, the API still boots, but persistence routes require a database connection for real storage.

## API Overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `GET /api/resumes`
- `POST /api/resumes`
- `GET /api/resumes/:id`
- `PUT /api/resumes/:id`
- `DELETE /api/resumes/:id`
- `POST /api/analysis/upload`
- `POST /api/analysis/text`
- `GET /api/analysis/history`
- `POST /api/jd/match`
- `POST /api/ai/generate`
- `GET /api/ai/history`
- `POST /api/export/pdf`
- `POST /api/export/docx`

## Production Notes

- Replace demo frontend auth submission with API calls to `/api/auth/login` and `/api/auth/register`.
- Use a hosted MongoDB cluster and a strong `JWT_SECRET`.
- Add object storage for uploaded files if resume PDFs should be retained.
- Add queueing for long AI analysis and export jobs at scale.
- Deploy the frontend to Vercel/Netlify and the backend to Render/Fly/Railway or a Node container platform.

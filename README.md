# AI Resume Roaster

Upload your resume as a PDF, get a brutally honest AI-powered review with a score and actionable feedback.

## Features

- Google OAuth sign-in
- Drag-and-drop PDF upload
- AI resume review powered by Anthropic Claude
- Score + categorized feedback cards
- SQLite (local) or PostgreSQL/Supabase (production) via Prisma

## Tech Stack

- Next.js 14 (Pages Router)
- NextAuth.js + Google Provider
- Prisma ORM
- Tailwind CSS
- Anthropic Claude API

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

3. Set up the database:

```bash
npx prisma migrate dev
```

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Notes

- The Anthropic API key must have available credits for real resume roasts.
- Set `MOCK_ROAST_FALLBACK="true"` only for local development without Anthropic credits.
- For Prisma CLI commands, create a `.env` file with the same `DATABASE_URL`.

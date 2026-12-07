# Victor Ikaraoha — Personal Portfolio

Independent personal portfolio website for Victor Ikaraoha. This repository is separate from MorphFolio, which is being developed as a portfolio-builder SaaS.

## Stack
- Next.js App Router, React 19, TypeScript, Tailwind CSS 4
- Vercel deployment target

## Local development
Requires Node.js 22+ and npm.

Run `npm install` then `npm run dev` and open http://localhost:3000.

## Commands
- `npm run lint`
- `npm run typecheck`
- `npm run build`

Profile and project content live in `src/data/profile.ts` and `src/data/projects.ts`.

Set `NEXT_PUBLIC_SITE_URL` to the canonical website origin before production deployment.

This is the personal portfolio only. Do not add MorphFolio SaaS authentication, tenant management, billing, AI-builder infrastructure, or SaaS database dependencies here.

# Mohammed Sajid — Portfolio

Next.js App Router, TypeScript, Tailwind CSS. No API keys or backend required.

## Local development
Install Node.js 20 or newer. Open this folder in VS Code, then run:

```bash
npm install
npm run dev
```
Open http://localhost:3000. To check production: `npm run typecheck` and `npm run build`.

## Personalize before publishing
- Add your professional photograph as `public/profile.jpg` and change `photo` in `app/data.ts` to `/profile.jpg`. The included SVG is a placeholder, not a generated likeness.
- Add your actual project repository and demo URLs in `app/data.ts`. Empty URLs are intentionally hidden.
- Add verified ML datasets, algorithms, evaluation metrics and results in `app/data.ts`; no accuracy figures have been invented.
- Add a resume PDF to `public/resume.pdf` and set `resume` to `/resume.pdf` in `app/data.ts` to enable its link.
- Verify education, skills and achievements before publication. Project illustrations are abstract CSS/SVG graphics, not screenshots.

## Deploy to Vercel
Create a GitHub repository, push the contents of this folder, then import it at https://vercel.com/new. Select Next.js (automatic detection), leave the default build settings, and deploy. No environment variables are needed.

## Verification
Source was generated in an offline environment; dependency installation and production build have not been executed here. Run the checks above before deploying.

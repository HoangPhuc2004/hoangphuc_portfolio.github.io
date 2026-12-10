# hoangphuc_portfolio.github.io

Online Portfolio built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, deployed to **GitHub Pages** via GitHub Actions.

## Live URL
- `https://hoangphuc2004.github.io/hoangphuc_portfolio.github.io/`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Personalization & Contact Form (No Backend Required)
1. Edit your profile, education, skills, and projects in `src/data/portfolioData.ts`.
2. Optional PDF CV: place your file at `public/cv.pdf` and set `cvUrl: `${import.meta.env.BASE_URL}cv.pdf`` in `src/data/portfolioData.ts`.
3. Contact form delivery:
   - Create a free access key at [Web3Forms](https://web3forms.com/) (or Formspree).
   - Set `web3formsAccessKey` in `src/data/portfolioData.ts` (or add `VITE_WEB3FORMS_KEY` in GitHub Repository **Settings → Secrets and variables → Actions → Variables**).
   - Without a key configured, the form prepares a `mailto:` email draft so visitors can still reach you.

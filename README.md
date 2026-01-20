# Alfred Marketing Site

World-class marketing site for Alfred - a vehicle maintenance and fleet management platform.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS 4
- **Linting:** ESLint + Prettier

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run format       # Format code with Prettier
npm run format:check # Check formatting
npm run type-check   # Run TypeScript checks
```

## Project Structure

```
/app                    # Next.js App Router pages
  /api/leads           # Lead submission API
  /blog                # Blog pages
  /empresas            # B2B fleet page
  /personas            # B2C personal page
  /servicios           # Services hub
  /talleres            # Workshop page
  /alianzas            # B2B2C partners page
  /nosotros            # About/culture page
  /legal               # Legal pages
/components
  /forms               # Multi-step forms
  /layout              # Header, Footer
  /sections            # Page sections
  /ui                  # UI components
/lib                   # Utilities
/content               # MDX/JSON content
/public/assets         # Static assets
/docs                  # Documentation
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

- **Analytics:** `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_MIXPANEL_TOKEN`
- **Lead routing:** `NEXT_PUBLIC_SLACK_WEBHOOK_*`
- **Scheduling:** `NEXT_PUBLIC_CALENDLY_URL`
- **Jobs:** `NEXT_PUBLIC_NOTION_JOBS_URL`

See `.env.example` for all variables.

## Documentation

- **[SETUP.md](./docs/SETUP.md)** - Asset placeholders and replacement instructions
- **[CONTENT_GUIDE.md](./docs/CONTENT_GUIDE.md)** - How to add services and blog posts

## Deployment

Built for Vercel but portable to other platforms:

```bash
npm run build
npm run start
```

## CI/CD

Recommended GitHub Actions workflow:

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run build
```

## License

Proprietary - Alfred © 2024

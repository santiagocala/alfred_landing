# Setup Guide

This document lists all placeholders and assets that need to be replaced before going to production.

## Fonts

### Gotham Font Swap

The site uses **Inter** as a fallback for Gotham. To swap:

1. Add Gotham WOFF2 files to `/public/fonts/`:
   - `gotham-black.woff2`
   - `gotham-book.woff2`

2. Update `/app/globals.css`:
   ```css
   @font-face {
     font-family: 'Gotham';
     src: url('/fonts/gotham-black.woff2') format('woff2');
     font-weight: 800;
     font-style: normal;
     font-display: swap;
   }
   
   @font-face {
     font-family: 'Gotham';
     src: url('/fonts/gotham-book.woff2') format('woff2');
     font-weight: 400;
     font-style: normal;
     font-display: swap;
   }
   ```

3. Update CSS variables:
   ```css
   --font-heading: 'Gotham', 'Inter', sans-serif;
   --font-body: 'Gotham', 'Inter', sans-serif;
   ```

## Logos & Images

### Required Assets

| Asset | Path | Description |
|-------|------|-------------|
| Logo | `/public/assets/logo.png` | Alfred logo (SVG preferred) |
| OG Image | `/public/og-image.jpg` | 1200x630px social share image |
| QR Code | `/public/assets/qr-onelink.png` | QR for app download |
| Favicon | `/app/favicon.ico` | Site favicon |

### Partner Logos

Add to `/public/assets/logos/`:
- `mapfre.png`
- `zurich.png`
- `itau.png`

### Social Proof Logos

Update components to use actual client logos:
- Home page: `socialProofLogos` array
- Empresas page: `socialProofLogos` array

## 3D Icons (Toy-like)

The design calls for "toy-like 3D" iconography. Current implementation uses emoji placeholders.

Options:
1. Use a 3D icon library (e.g., Icons8 3D Fluency)
2. Commission custom 3D icons
3. Use Spline/Rive for animated 3D

Replace emoji with actual icons in:
- Segment selector cards
- Services cards
- Benefits sections

## Environment Variables

### Required for Production

```env
# Analytics
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_MIXPANEL_TOKEN=your_token

# Lead routing
NEXT_PUBLIC_SLACK_WEBHOOK_EMPRESAS=https://hooks.slack.com/...
NEXT_PUBLIC_SLACK_WEBHOOK_TALLERES=https://hooks.slack.com/...
NEXT_PUBLIC_SLACK_WEBHOOK_ALIANZAS=https://hooks.slack.com/...

# Scheduling
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/alfred/demo

# Jobs
NEXT_PUBLIC_NOTION_JOBS_URL=https://notion.so/alfred/jobs

# Site URL
NEXT_PUBLIC_BASE_URL=https://alfred.co
```

### Optional

```env
# Map (optional)
NEXT_PUBLIC_MAPBOX_TOKEN=pk.xxx

# ROI Calculator (if external)
NEXT_PUBLIC_ROI_CALCULATOR_URL=https://calculator.alfred.co
```

## ROI Calculator

The Empresas page has a placeholder for an ROI calculator.

**Option A:** Embed external calculator
- Set `NEXT_PUBLIC_ROI_CALCULATOR_URL` in env
- Update `/app/empresas/page.tsx` to use iframe

**Option B:** Build custom calculator
- Awaiting screenshots/specs from user
- Will be a dark-themed calculator with lime highlights
- Needs backend connection for actual calculations

## Contact Information

Update these placeholders:

- Phone: `+57 300 123 4567` → Real number
- Email: `hola@alfred.co` → Verified email
- Social links in Footer → Real URLs

## SEO

Before launch:

1. Update `NEXT_PUBLIC_BASE_URL` to production URL
2. Replace `/public/og-image.jpg` with branded image
3. Verify all page titles and descriptions
4. Submit sitemap to Google Search Console

## Launch Checklist

- [ ] Gotham fonts added
- [ ] Logo and OG image replaced
- [ ] Partner logos added
- [ ] QR code generated
- [ ] Slack webhooks configured
- [ ] Calendly URL set
- [ ] Analytics IDs configured
- [ ] Contact info updated
- [ ] Legal pages reviewed by legal team
- [ ] SSL certificate configured
- [ ] Sitemap submitted to Google

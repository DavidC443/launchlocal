# LaunchLocal

LaunchLocal is a polished demo web app for small local business owners who want to turn one promotion or event into a full ready-to-use marketing campaign.

Tagline: Turn one offer into a full local marketing campaign.

## What it includes

- A modern single-page landing experience
- A validated campaign generator form
- English, Spanish, and bilingual output support
- Ready-to-copy content blocks for:
  - Instagram caption
  - Facebook post
  - Flyer / promotional copy
  - SMS promo text
  - Short email promo
  - Website hero headline and subheadline
  - 7-day content calendar
- Demo presets for quick walkthroughs
- Mocked generation logic organized for future AI integration

## Tech stack

- Next.js
- React
- TypeScript
- Plain CSS with a shared design system in `globals.css`

## Project structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    copy-button.tsx
    features.tsx
    generator-form.tsx
    generator-section.tsx
    hero.tsx
    output-card.tsx
    results-view.tsx
    sample-presets.tsx
  lib/
    generate-campaign.ts
    mock-data.ts
    types.ts
    utils.ts
```

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Start the local development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Notes for v1

- Content generation is mocked through `src/lib/generate-campaign.ts`
- The UI already uses a reusable result structure so a real AI backend can replace the mock generator later
- The app ships with realistic sample data so the experience feels alive on first load

## Suggested v2 improvements

- Connect to a real AI text generation API
- Add downloadable campaign exports
- Save and reload campaign history
- Offer channel-specific tone controls and campaign length settings
- Add analytics or performance suggestions for each generated asset

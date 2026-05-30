# AI Review System

An AI-powered Google Review assistant for service businesses. Customers scan a QR code, select what they loved, and get an AI-polished review ready to paste on Google Maps.

**Cost: $0** (Gemini free API + Vercel free hosting)

## Features

- **Branded landing pages** per business (custom colors, name, keywords)
- **AI review generation** via Google Gemini (free tier)
- **Tone & length options** (Professional/Casual/Enthusiastic/Heartfelt + Short/Medium/Detailed)
- **Negative feedback protection** (1-3 stars go to private feedback, not Google)
- **Fallback generation** (template-based reviews if API is down)
- **QR code generator** (admin dashboard)
- **Copy to clipboard** + direct Google Maps link
- **Rate limiting** to prevent API abuse
- **Mobile-first** responsive design
- **6 demo businesses** (restaurant, hospital, salon, shop, gym, hotel)

## Quick Start

### 1. Install

```bash
npm install
```

### 2. Add Gemini API Key

Get a free key from [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

```bash
cp .env.example .env.local
# Edit .env.local and add your key
```

### 3. Run

```bash
npm run dev
```

### 4. Visit

| Page | URL |
|------|-----|
| Home | http://localhost:3000 |
| Admin (QR codes) | http://localhost:3000/admin |
| Restaurant demo | http://localhost:3000/review/sample-restaurant |
| Hospital demo | http://localhost:3000/review/sample-hospital |
| Salon demo | http://localhost:3000/review/sample-salon |
| Shop demo | http://localhost:3000/review/sample-shop |
| Gym demo | http://localhost:3000/review/sample-gym |
| Hotel demo | http://localhost:3000/review/sample-hotel |

## Deploy to Vercel (Free)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Add environment variable: `GEMINI_API_KEY` = your key
4. Deploy. Done.

## Adding a Real Business

Edit `src/config/businesses.ts`:

```typescript
"my-cafe": {
  id: "my-cafe",
  name: "My Awesome Cafe",
  type: "restaurant",
  description: "Best coffee in town",
  googleReviewLink: "https://search.google.com/local/writereview?placeid=ChIJ_YOUR_PLACE_ID",
  theme: {
    primaryColor: "#8B4513",
    secondaryColor: "#1a1a2e",
    bgGradientFrom: "#FFF8F0",
    bgGradientTo: "#FFE8D0",
    accentColor: "#8B4513",
  },
  keywords: [
    "Amazing coffee",
    "Cozy atmosphere",
    "Friendly baristas",
    // ... add 12-15 keywords
  ],
}
```

### Finding Your Google Place ID

1. Search your business on [Google Maps](https://maps.google.com)
2. Click "Write a review"
3. The URL contains your Place ID
4. Format: `https://search.google.com/local/writereview?placeid=ChIJ...`

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── generate-qr/route.ts    # QR code generation
│   │   └── refine-review/route.ts   # AI review + rate limiting + fallback
│   ├── admin/page.tsx               # QR code dashboard
│   ├── review/[businessId]/page.tsx # Customer review page
│   ├── not-found.tsx                # 404 page
│   ├── layout.tsx                   # Root layout + SEO
│   └── page.tsx                     # Homepage
├── components/
│   ├── KeywordSelector.tsx          # Keyword pills
│   ├── NegativeFeedbackForm.tsx     # Private feedback (1-3 stars)
│   ├── ReviewGenerator.tsx          # Generated review + actions
│   ├── StarRating.tsx               # Star rating input
│   └── ToneSelector.tsx             # Tone + length picker
├── config/
│   └── businesses.ts                # All business configs
└── lib/
    ├── fallback-review.ts           # Template-based fallback
    └── rate-limit.ts                # In-memory rate limiter
```

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Google Gemini 2.0 Flash (free)
- QRCode library

## License

MIT

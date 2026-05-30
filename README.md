# AI Review System (Static Version)

AI-powered Google Review assistant for service businesses. Zero build step, deploy by drag-and-drop.

## How It Works

1. Customer scans QR code at the business
2. Lands on a branded review page
3. Selects positive keywords + optional custom text
4. Chooses tone and length
5. AI generates a polished review (Gemini free API)
6. User copies review and gets redirected to Google Maps

## Deploy on Netlify (FREE - 30 seconds)

### Option A: Drag & Drop
1. Download/clone this folder
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the entire folder onto the page
4. Done! Your site is live.

### Option B: GitHub + Netlify
1. Push this to GitHub
2. Connect to Netlify
3. Add environment variable: `GEMINI_API_KEY` = your key
4. Auto-deploys on every push

## Setup

1. Get free Gemini API key: https://aistudio.google.com/app/apikey
2. Add it as environment variable `GEMINI_API_KEY` in Netlify
   (Site settings > Environment variables)

## File Structure

```
/
├── index.html              # Home page
├── admin.html              # QR code generator
├── netlify.toml            # Netlify config
├── css/
│   └── style.css           # All styles
├── js/
│   ├── businesses.js       # Business configurations
│   ├── review.js           # Review page logic
│   └── fallback.js         # Fallback when API unavailable
├── businesses/
│   ├── sample-restaurant.html
│   ├── sample-hospital.html
│   ├── sample-salon.html
│   ├── sample-shop.html
│   ├── sample-gym.html
│   └── sample-hotel.html
└── netlify/
    └── functions/
        └── refine-review.js  # Serverless AI function
```

## Adding a Real Business

1. Add config in `js/businesses.js`
2. Copy any business HTML file and change the business ID at the bottom
3. Update the Google review link with your Place ID
4. Deploy

## Features

- AI review generation (Gemini 2.0 Flash - free)
- 6 demo businesses with 15 keywords each
- Tone: Professional, Casual, Enthusiastic, Heartfelt
- Length: Short, Medium, Detailed
- Negative feedback protection (1-3 stars stay private)
- Fallback generation when API is down
- QR code generator
- Copy to clipboard + Google Maps redirect
- Mobile-first responsive design
- Zero build step
- Free hosting on Netlify

## Cost: $0

- Gemini API: Free tier
- Netlify: Free tier (100GB bandwidth/month)
- No database needed

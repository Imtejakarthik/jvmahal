# JV Mahal A/C Hall - Setup Guide

## Quick Start

### 1. Environment Variables
Copy `.env.example` to `.env.local` and update with your credentials:

```bash
cp .env.example .env.local
```

#### Required Environment Variables:
- `RESEND_API_KEY`: Your Resend email service API key (provided: `re_RNwMWf5X_15wFgC5PeTRoWdtp4ETmJrAp`)
- `CONTACT_EMAIL`: Where contact form submissions will be sent (`jvmahal.apk@gmail.com`)

### 2. Install Dependencies
```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Run Development Server
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Features

### Contact Form Integration
- **Email Service**: Resend (fully configured)
- **Endpoint**: POST `/api/contact`
- **Fields**: Name, Email, Phone, Message
- **Destination**: Emails are sent to the address specified in `CONTACT_EMAIL`

### Event Venue Information
- **Location**: Opposite Thirukumaran Nagar Bus Stop, Madurai Road, Palayampatti, Aruppukottai 626101, Tamil Nadu
- **Main Hall Capacity**: 500+ guests
- **Dining Capacity**: 200+ seats (premium & normal dining)
- **Kitchen**: 800 sq ft modular kitchen (veg & non-veg cuisine)
- **Phone**: 9443433907, 8838040269, 9442323937
- **Email**: jvmahal.apk@gmail.com
- **Instagram**: @jvmahal.apk

## Pages

- **Home** (`/`): Hero section with event venue overview
- **About** (`/about`): Venue details and commitment
- **Events** (`/events`): Event types and venue capacities
- **Gallery** (`/gallery`): Visual showcase of the venue
- **Contact** (`/contact`): Contact form and information

## Deployment

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel project settings:
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
4. Deploy!

### Environment Variables for Production
Make sure these are set in your Vercel project:
```
RESEND_API_KEY=re_RNwMWf5X_15wFgC5PeTRoWdtp4ETmJrAp
CONTACT_EMAIL=jvmahal.apk@gmail.com
NEXT_PUBLIC_APP_NAME=JV Mahal A/C Hall
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

## Design Features

- **Color Scheme**: Maroon, Gold, Cream, Teak (Tamil Nadu heritage theme)
- **Typography**: Serif headers with sans-serif body text
- **Images**: All images are professional Tamil Nadu-style photos
- **Responsive**: Fully responsive design for mobile, tablet, and desktop

## Support

For inquiries or support, contact:
- **Phone**: 9443433907
- **Email**: jvmahal.apk@gmail.com
- **Instagram**: @jvmahal.apk

---

Last Updated: February 2026

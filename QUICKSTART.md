# JV Mahal A/C Hall - Quick Start Guide

## 3-Step Setup

### Step 1: Set Up Environment Variables
Create a `.env.local` file in the project root:

```bash
# Copy the example file
cp .env.example .env.local
```

Your `.env.local` should contain:
```
RESEND_API_KEY=re_RNwMWf5X_15wFgC5PeTRoWdtp4ETmJrAp
CONTACT_EMAIL=jvmahal.apk@gmail.com
NEXT_PUBLIC_APP_NAME=JV Mahal A/C Hall
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 2: Install & Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The website will be available at `http://localhost:3000`

### Step 3: Test Contact Form
1. Go to http://localhost:3000/contact
2. Fill out the form with test data
3. Click "Send Message"
4. Check your email (jvmahal.apk@gmail.com) for the submission

## What's Included

✅ **Fully Responsive Website**
- Hero section with improved text visibility
- About page with venue details
- Events showcase page
- Beautiful gallery with 19 Tamil Nadu-style images
- Contact form with Resend integration

✅ **Contact Form Features**
- Fully configured with Resend email service
- Sends to jvmahal.apk@gmail.com
- Mobile-friendly design
- Real-time validation
- Success/error notifications

✅ **Professional Design**
- Tamil Nadu heritage color scheme (Maroon, Gold, Cream, Teak)
- Responsive across all devices
- Optimized images
- Modern UI with smooth interactions

✅ **SEO Ready**
- Proper meta tags and open graph data
- Semantic HTML structure
- Fast page load times
- Mobile-friendly

## File Structure

```
/jvmahal
├── app/
│   ├── page.tsx (Home)
│   ├── about/page.tsx (About)
│   ├── events/page.tsx (Events)
│   ├── gallery/page.tsx (Gallery)
│   ├── contact/page.tsx (Contact)
│   ├── api/contact/route.ts (Contact API)
│   └── layout.tsx (Root layout)
├── components/
│   ├── hero-section.tsx
│   ├── welcome-section.tsx
│   ├── experiences-preview.tsx
│   ├── amenities-preview.tsx
│   ├── testimonials-section.tsx
│   ├── contact-form.tsx
│   ├── navigation.tsx
│   ├── footer.tsx
│   └── ui/ (Shadcn components)
├── public/
│   └── jvmahal-*.jpg (All venue images)
├── .env.local (⚠️ Never commit this)
├── .env.example (✓ Safe to commit)
├── package.json
└── README.md
```

## Common Tasks

### Update Contact Email
Edit `.env.local` and change:
```
CONTACT_EMAIL=new-email@example.com
```

### Customize Venue Information
Edit these files:
- `/app/about/page.tsx` - About page content
- `/app/contact/page.tsx` - Contact details and phone numbers
- `/components/footer.tsx` - Footer information

### Add More Images
1. Place new images in `/public/`
2. Update component files to reference them
3. Images should be in JPEG format for best performance

### Deploy to Vercel
1. Push code to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel settings
4. Deploy with one click!

## Environment Variables Explained

| Variable | Purpose | Example |
|----------|---------|---------|
| `RESEND_API_KEY` | Email service API key | `re_RNwMWf5X_...` |
| `CONTACT_EMAIL` | Where inquiries are sent | `jvmahal.apk@gmail.com` |
| `NEXT_PUBLIC_APP_NAME` | App display name | `JV Mahal A/C Hall` |
| `NEXT_PUBLIC_APP_URL` | Website URL | `http://localhost:3000` |

⚠️ **Important**: `NEXT_PUBLIC_*` variables are visible in browser, so never put secrets there.

## Troubleshooting

### Contact Form Not Sending?
1. Check `.env.local` has correct `RESEND_API_KEY`
2. Verify `CONTACT_EMAIL` is set
3. Check Vercel/Server logs for errors
4. Make sure all dependencies installed: `npm install`

### Images Not Loading?
1. Check image files exist in `/public/`
2. Verify file names match component references
3. Clear browser cache (Ctrl+Shift+Delete)
4. Restart dev server: `npm run dev`

### Text Not Visible on Hero?
Already fixed! Hero section now has:
- Darker overlay (better contrast)
- Larger, bolder text
- Drop shadows for readability
- All devices optimized

### Build Errors?
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

## Support

**JV Mahal A/C Hall Contact:**
- 📞 Phone: 9443433907, 8838040269, 9442323937
- 📧 Email: jvmahal.apk@gmail.com
- 📍 Address: Opposite Thirukumaran Nagar Bus Stop, Madurai Road, Palayampatti, Aruppukottai 626101, Tamil Nadu
- 📱 Instagram: @jvmahal.apk

---

**Ready to go?** Start with `npm run dev` 🚀

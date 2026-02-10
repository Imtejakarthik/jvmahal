# JV Mahal A/C Hall - Verification Checklist

## Before Launch

### Environment Setup ✓
- [ ] `.env.local` file created with:
  - [ ] `RESEND_API_KEY=re_RNwMWf5X_15wFgC5PeTRoWdtp4ETmJrAp`
  - [ ] `CONTACT_EMAIL=jvmahal.apk@gmail.com`
  - [ ] `NEXT_PUBLIC_APP_NAME=JV Mahal A/C Hall`
  - [ ] `NEXT_PUBLIC_APP_URL` set appropriately

### Dependencies ✓
- [ ] All dependencies installed (`npm install` or `pnpm install`)
- [ ] `resend` package version 6.9.1+ installed
- [ ] Next.js 16.1.6+ configured

### Website Content ✓
- [ ] Hero section text is visible and readable
- [ ] All 15 images loaded and visible:
  - [ ] jvmahal-hero.jpg (Hero)
  - [ ] jvmahal-interior.jpg (Welcome)
  - [ ] jvmahal-banquet.jpg (Banquet)
  - [ ] jvmahal-dining.jpg (Dining)
  - [ ] jvmahal-courtyard.jpg (Courtyard)
  - [ ] jvmahal-room.jpg (Room)
  - [ ] jvmahal-architecture.jpg (Architecture)
  - [ ] jvmahal-pool.jpg (Pool)
  - [ ] jvmahal-performance.jpg (Performance)
  - [ ] jvmahal-spa.jpg (Spa)
  - [ ] jvmahal-wedding.jpg (Wedding)
  - [ ] jvmahal-conference.jpg (Conference)
  - [ ] jvmahal-dance.jpg (Dance)
  - [ ] jvmahal-private-dining.jpg (Private Dining)
  - [ ] jvmahal-culinary.jpg (Culinary)
  - [ ] jvmahal-wellness.jpg (Wellness)
  - [ ] jvmahal-exterior.jpg (Exterior)
  - [ ] jvmahal-lobby.jpg (Lobby)
  - [ ] jvmahal-arts.jpg (Arts)

### Pages & Navigation ✓
- [ ] Home page displays correctly
- [ ] About page has JV Mahal information
- [ ] Events page lists all event types
- [ ] Gallery page shows all images
- [ ] Contact page displays:
  - [ ] Phone: 9443433907, 8838040269, 9442323937
  - [ ] Email: jvmahal.apk@gmail.com
  - [ ] Address: Opposite Thirukumaran Nagar Bus Stop, Madurai Road, Palayampatti, Aruppukottai
  - [ ] Instagram link to @jvmahal.apk
- [ ] Navigation bar shows "JV Mahal A/C Hall"
- [ ] Footer has correct contact information

### Contact Form ✓
- [ ] Contact form loads on Contact page
- [ ] Form fields visible: Name, Email, Phone, Message
- [ ] "Send Message" button is clickable
- [ ] Form validation works (required fields)
- [ ] Test submission (check email at jvmahal.apk@gmail.com)
- [ ] Success toast message appears
- [ ] Form clears after successful submission

### Responsive Design ✓
- [ ] Website looks good on mobile (320px)
- [ ] Website looks good on tablet (768px)
- [ ] Website looks good on desktop (1024px+)
- [ ] Hero text remains readable on all sizes
- [ ] Buttons are clickable on all screen sizes

### Performance ✓
- [ ] Page load time acceptable (< 5s)
- [ ] Images load without errors
- [ ] Navigation is smooth
- [ ] No console errors in browser dev tools

### SEO & Metadata ✓
- [ ] Page title: "JV Mahal A/C Hall - Premium Event Venue in Aruppukottai"
- [ ] Meta description includes event venue keywords
- [ ] Open Graph data configured
- [ ] All pages have proper meta tags

## Local Testing Checklist

```bash
# 1. Start development server
npm run dev

# 2. Open browser and check
# - http://localhost:3000 (Homepage)
# - http://localhost:3000/about (About)
# - http://localhost:3000/events (Events)
# - http://localhost:3000/gallery (Gallery)
# - http://localhost:3000/contact (Contact)

# 3. Test contact form
# - Fill all required fields
# - Click "Send Message"
# - Check email for submission
```

## Production Deployment

### Before Deploying to Vercel
- [ ] All local tests pass
- [ ] `.env.local` is NOT committed (check .gitignore)
- [ ] `.env.example` is in repository (templates for CI/CD)
- [ ] All images are optimized and loading
- [ ] Contact form works locally

### Vercel Project Setup
1. Connect GitHub repository to Vercel
2. Add these environment variables in Vercel Project Settings:
   ```
   RESEND_API_KEY=re_RNwMWf5X_15wFgC5PeTRoWdtp4ETmJrAp
   CONTACT_EMAIL=jvmahal.apk@gmail.com
   NEXT_PUBLIC_APP_NAME=JV Mahal A/C Hall
   NEXT_PUBLIC_APP_URL=https://yourdomain.com
   ```
3. Deploy!

### Post-Deployment
- [ ] Website loads at custom domain
- [ ] Hero text is visible
- [ ] All images display correctly
- [ ] Contact form sends emails successfully
- [ ] Mobile responsiveness works
- [ ] No console errors

## Support

If you encounter any issues:
1. Check `.env.local` has correct API key
2. Ensure all dependencies are installed
3. Clear `.next` folder and rebuild: `rm -rf .next && npm run dev`
4. Check Vercel project logs for API errors
5. Test Resend API key at https://resend.com

---

Status: ✓ Ready for Launch
Last Updated: February 2026

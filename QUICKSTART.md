# 🚀 ReviewFlow Website - Quick Start Guide

Welcome! This guide will get you up and running in under 5 minutes.

## ✅ Prerequisites

Make sure you have installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

Check your versions:
```bash
node --version  # Should show v18.x or higher
npm --version   # Should show v8.x or higher
```

## 🏃 Getting Started

### 1. Install Dependencies
```bash
cd /workspace
npm install
```

This will install all required packages (~291 packages, takes ~10 seconds).

### 2. Start Development Server
```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 3. Open in Browser

Open your browser and go to:
```
http://localhost:5173
```

You should see the ReviewFlow landing page! 🎉

## 📁 Project Overview

```
Key Files You'll Edit Most:
├── src/components/       # All page sections
│   ├── Hero.tsx         # Landing section
│   ├── Features.tsx     # Feature cards
│   ├── Pricing.tsx      # Pricing tiers
│   └── ...              # Other sections
├── src/index.css        # Global styles & colors
└── src/store/           # App state management
```

## 🎨 Quick Customization

### Change Colors
Edit `src/index.css`:
```css
:root {
  --primary: 221.2 83.2% 53.3%;  /* Blue - change these values! */
}
```

### Change Hero Text
Edit `src/components/Hero.tsx`:
```tsx
<h1 className="text-4xl ...">
  Get 5x More Google Reviews with WhatsApp Automation
  {/* Change this text ^ */}
</h1>
```

### Change Pricing
Edit `src/components/Pricing.tsx`:
```tsx
const plans = [
  {
    name: "Starter",
    price: "₹999",  // Change price here
    features: [
      "Up to 100 requests/month",  // Edit features
      // ...
    ]
  }
]
```

## 🛠️ Available Commands

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Check code quality
npm run lint
```

## 📱 Responsive Design

The website is fully responsive! Test it:
1. Open dev server in browser
2. Open DevTools (F12 or right-click → Inspect)
3. Click the device toolbar icon (Ctrl+Shift+M)
4. Select different devices (iPhone, iPad, etc.)

## 🎯 What's Included

### ✅ Sections Built
- [x] Fixed navigation header with mobile menu
- [x] Hero section with CTA and phone mockup
- [x] Problem section with statistics
- [x] How It Works (3 steps)
- [x] Features grid (10 features)
- [x] Dashboard preview with charts
- [x] Testimonials (6 customers)
- [x] Pricing (3 tiers)
- [x] FAQ (12 questions)
- [x] Footer with links

### ✅ Technologies Integrated
- [x] React 18 + TypeScript
- [x] Vite (super fast builds)
- [x] Tailwind CSS (styling)
- [x] shadcn/ui (components)
- [x] React Query (data fetching)
- [x] Zustand (state management)
- [x] Lucide Icons

### ✅ Features
- [x] Fully responsive (mobile, tablet, desktop)
- [x] Modern animations
- [x] Accessible components
- [x] SEO-friendly structure
- [x] Production-ready build
- [x] TypeScript for type safety
- [x] ESLint configured

## 🎬 Next Steps

### 1. Customize Content
Go through each component and update:
- Text and copy
- Images (add real ones)
- Links and CTAs
- Contact information

### 2. Add Real API Integration
Edit `src/lib/api.ts`:
```typescript
export const api = {
  getReviewStats: async () => {
    // Replace mock with real API call
    const response = await fetch('https://your-api.com/stats')
    return response.json()
  }
}
```

### 3. Connect Forms
Add form handling in components:
```tsx
import { useMutation } from '@tanstack/react-query'

function ContactForm() {
  const submitForm = useMutation({
    mutationFn: api.submitFeedback,
    onSuccess: () => alert('Message sent!')
  })
  
  // Add form JSX
}
```

### 4. Deploy

**Option A - Vercel (Easiest)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**Option B - Netlify**
1. Run `npm run build`
2. Upload `dist/` folder to Netlify
3. Done!

**Option C - Your Own Server**
```bash
npm run build
# Upload dist/ folder to your server
```

## 🆘 Troubleshooting

### Port 5173 is already in use
```bash
# Kill the process using the port
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

### Changes not showing up
1. Stop the dev server (Ctrl+C)
2. Clear browser cache (Ctrl+Shift+R)
3. Restart: `npm run dev`

### TypeScript errors
```bash
# Check all errors
npx tsc --noEmit

# Often fixed by restarting IDE/editor
```

### Build errors
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📖 Learn More

- **Detailed docs**: See `DEVELOPMENT.md`
- **React docs**: https://react.dev
- **Tailwind docs**: https://tailwindcss.com
- **shadcn/ui**: https://ui.shadcn.com

## 💡 Pro Tips

1. **Use TypeScript** - It will catch errors before runtime
2. **Check mobile first** - Most users will be on mobile
3. **Optimize images** - Use WebP format, compress images
4. **Test on real devices** - Emulators aren't perfect
5. **Use Lighthouse** - Check performance scores (Chrome DevTools)

## 🎉 You're All Set!

Your ReviewFlow website is ready for customization and deployment.

**Need help?** Check:
- `README.md` - Overview
- `DEVELOPMENT.md` - Detailed guide
- Component files - Each has inline comments

---

**Happy coding!** 🚀

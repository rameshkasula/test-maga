# ReviewFlow - WhatsApp Review Automation Platform

A modern, responsive SaaS landing page for ReviewFlow - an automated WhatsApp review collection platform for small and local businesses.

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **React Query** - Powerful data fetching and caching
- **Zustand** - Lightweight state management
- **Lucide React** - Beautiful icon library

## ✨ Features

- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Modern UI with smooth animations
- 🎯 SEO-friendly structure
- ⚡ Lightning-fast performance with Vite
- 🔧 TypeScript for type safety
- 🎭 Beautiful gradient backgrounds and micro-interactions
- 📊 Interactive dashboard preview
- 💬 WhatsApp-themed design elements
- 🌈 Accessible components using Radix UI

## 📋 Sections

1. **Hero** - Eye-catching landing section with CTA
2. **Problem** - Highlights pain points for local businesses
3. **How It Works** - 3-step process explanation
4. **Features** - 10 key features with cards
5. **Dashboard Preview** - Beautiful analytics mockup
6. **Testimonials** - 6 customer success stories
7. **Pricing** - 3-tier pricing plans with comparison
8. **FAQ** - 12 frequently asked questions with accordion
9. **Footer** - Complete footer with links and contact info

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🏗️ Project Structure

```
/workspace
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── accordion.tsx
│   │   ├── Header.tsx       # Navigation header
│   │   ├── Hero.tsx         # Hero section
│   │   ├── Problem.tsx      # Problem statement
│   │   ├── HowItWorks.tsx   # Process explanation
│   │   ├── Features.tsx     # Features grid
│   │   ├── DashboardPreview.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   ├── FAQ.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   └── utils.ts         # Utility functions
│   ├── store/
│   │   └── useStore.ts      # Zustand store
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Customization

### Colors

The color scheme is defined in `src/index.css` using CSS variables. Modify the color values to match your brand:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  /* ... other colors */
}
```

### Content

All content is stored directly in the components. Update the text, copy, and messaging in:
- `src/components/Hero.tsx` - Main headline and value proposition
- `src/components/Features.tsx` - Feature descriptions
- `src/components/Pricing.tsx` - Pricing tiers and features
- `src/components/Testimonials.tsx` - Customer testimonials
- `src/components/FAQ.tsx` - Questions and answers

### Adding New Components

```tsx
// 1. Create component in src/components/
export const NewSection = () => {
  return (
    <section className="py-20 bg-white">
      {/* Your content */}
    </section>
  )
}

// 2. Import and add to App.tsx
import { NewSection } from './components/NewSection'

function App() {
  return (
    <>
      {/* ... */}
      <NewSection />
      {/* ... */}
    </>
  )
}
```

## 🔧 State Management

Zustand is configured for global state management. Example usage:

```tsx
import { useStore } from '@/store/useStore'

const Component = () => {
  const { selectedPlan, setSelectedPlan } = useStore()
  
  return (
    <button onClick={() => setSelectedPlan('Pro')}>
      Select Plan
    </button>
  )
}
```

## 📱 Responsive Design

All components are fully responsive with Tailwind's responsive utilities:

- `sm:` - Small screens (640px+)
- `md:` - Medium screens (768px+)
- `lg:` - Large screens (1024px+)
- `xl:` - Extra large screens (1280px+)

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
# Deploy dist/ folder
```

### Build Output

The production build outputs to `dist/` directory.

## 📄 License

This project is created for ReviewFlow SaaS platform.

## 🤝 Contributing

This is a private project. For any issues or suggestions, please contact the development team.

---

Built with ❤️ for small and local businesses in India

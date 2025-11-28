# ReviewFlow Website - Development Guide

## 🎯 Project Overview

This is a complete, production-ready landing page for ReviewFlow - a SaaS platform that helps small and local businesses collect more Google reviews through WhatsApp automation.

## 🏗️ Architecture

### Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5 (Lightning-fast HMR and builds)
- **Styling**: Tailwind CSS 3 with custom design system
- **UI Components**: shadcn/ui (Radix UI + Tailwind)
- **State Management**: Zustand (lightweight, <1KB)
- **Data Fetching**: React Query (TanStack Query)
- **Icons**: Lucide React
- **Animations**: Tailwind CSS animations + custom keyframes

### Design System

#### Colors
- **Primary**: Blue (#3B82F6) - Trust, technology
- **Secondary**: Green (#10B981) - Growth, WhatsApp
- **Accent**: Purple (#8B5CF6) - Premium features
- **Neutrals**: Gray scale for text and backgrounds

#### Typography
- **Headings**: Bold, 2xl-6xl sizes
- **Body**: Regular, comfortable line-height
- **Font**: System font stack (fast loading)

#### Spacing
- Consistent 4px base unit
- Section padding: 5rem (py-20)
- Container max-width: Responsive with padding

#### Components
All components follow atomic design principles:
- Atoms: Button, Card (shadcn/ui)
- Molecules: Feature cards, testimonial cards
- Organisms: Hero, Pricing, FAQ sections
- Templates: Full page layout

## 📁 File Structure Explained

```
/workspace
├── src/
│   ├── components/
│   │   ├── ui/                  # Reusable shadcn/ui components
│   │   │   ├── button.tsx       # Button with variants (default, outline, ghost, etc.)
│   │   │   ├── card.tsx         # Card container with header, content, footer
│   │   │   └── accordion.tsx    # Collapsible Q&A component
│   │   │
│   │   ├── Header.tsx           # Fixed navigation with mobile menu
│   │   ├── Hero.tsx             # Landing section with CTA and phone mockup
│   │   ├── Problem.tsx          # Pain points and statistics
│   │   ├── HowItWorks.tsx       # 3-step process with icons
│   │   ├── Features.tsx         # 10 feature cards in grid
│   │   ├── DashboardPreview.tsx # Analytics mockup with charts
│   │   ├── Testimonials.tsx     # 6 customer success stories
│   │   ├── Pricing.tsx          # 3-tier pricing with features
│   │   ├── FAQ.tsx              # Accordion with 12 Q&As
│   │   ├── Footer.tsx           # Links, contact, social
│   │   ├── CTA.tsx              # Reusable call-to-action component
│   │   └── index.ts             # Component exports
│   │
│   ├── lib/
│   │   ├── utils.ts             # cn() helper for className merging
│   │   └── api.ts               # API utilities + React Query examples
│   │
│   ├── store/
│   │   └── useStore.ts          # Zustand global state
│   │
│   ├── App.tsx                  # Main app with React Query provider
│   ├── main.tsx                 # Entry point
│   ├── index.css                # Global styles + Tailwind
│   └── vite-env.d.ts            # TypeScript declarations
│
├── public/
│   └── vite.svg                 # Favicon
│
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── vite.config.ts               # Vite configuration with path aliases
├── tailwind.config.js           # Tailwind + shadcn configuration
├── tsconfig.json                # TypeScript configuration
├── components.json              # shadcn/ui configuration
├── .eslintrc.cjs                # ESLint rules
└── .gitignore                   # Git ignore patterns
```

## 🎨 Component Design Patterns

### 1. Section Pattern
All major sections follow this structure:

```tsx
export const SectionName = () => {
  return (
    <section className="py-20 bg-[color]">
      <div className="container mx-auto px-4">
        {/* Section badge */}
        <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          Badge Text
        </div>
        
        {/* Section heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Main Heading
        </h2>
        
        {/* Section description */}
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Description text
        </p>
        
        {/* Section content */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Content items */}
        </div>
      </div>
    </section>
  )
}
```

### 2. Card Pattern
Using shadcn/ui Card components:

```tsx
<Card className="hover:shadow-lg transition-shadow">
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Main content */}
  </CardContent>
  <CardFooter>
    {/* Actions */}
  </CardFooter>
</Card>
```

### 3. Gradient Pattern
Consistent gradient usage:

```tsx
// Background gradients
className="bg-gradient-to-br from-blue-100 to-green-100"

// Text gradients
className="bg-gradient-to-r from-blue-600 to-green-600 text-transparent bg-clip-text"

// Button gradients
className="bg-gradient-to-r from-blue-600 to-green-600 text-white"
```

## 🔧 State Management

### Zustand Store
Located in `src/store/useStore.ts`:

```typescript
interface AppState {
  selectedPlan: string | null
  setSelectedPlan: (plan: string) => void
  isModalOpen: boolean
  setIsModalOpen: (isOpen: boolean) => void
}
```

**Usage Example:**
```tsx
import { useStore } from '@/store/useStore'

const Component = () => {
  const { selectedPlan, setSelectedPlan } = useStore()
  
  return (
    <button onClick={() => setSelectedPlan('Pro')}>
      Select Pro Plan
    </button>
  )
}
```

## 🔌 React Query Integration

### Setup
React Query is configured in `App.tsx`:

```tsx
const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* Components */}
    </QueryClientProvider>
  )
}
```

### API Functions
Located in `src/lib/api.ts`:

```typescript
export const api = {
  getReviewStats: async (): Promise<ReviewStats> => {},
  getCustomers: async (): Promise<Customer[]> => {},
  sendReviewRequest: async (customerId: string) => {},
  submitFeedback: async (data) => {},
}
```

### Usage Example
```tsx
import { useQuery, useMutation } from '@tanstack/react-query'
import { api } from '@/lib/api'

function Dashboard() {
  // Query
  const { data, isLoading, error } = useQuery({
    queryKey: ['reviewStats'],
    queryFn: api.getReviewStats,
  })

  // Mutation
  const sendRequest = useMutation({
    mutationFn: api.sendReviewRequest,
    onSuccess: () => {
      console.log('Request sent!')
    },
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error!</div>

  return <div>{data.totalReviews} reviews</div>
}
```

## 🎯 SEO Optimization

### Meta Tags
Located in `index.html`:

```html
<meta name="description" content="ReviewFlow - Get 5x more Google reviews..." />
<title>ReviewFlow - Automated WhatsApp Review Collection</title>
```

### Semantic HTML
- Proper heading hierarchy (h1 → h2 → h3)
- Section elements with IDs for navigation
- Alt text for images (when added)
- Accessible button labels

### Performance
- Code splitting with Vite
- Tree shaking for unused code
- Lazy loading images (when implemented)
- Optimized bundle size (~265KB JS, 29KB CSS)

## 🚀 Development Workflow

### Commands
```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Development Process
1. Start dev server: `npm run dev`
2. Edit components in `src/components/`
3. Hot Module Replacement (HMR) updates instantly
4. Check browser console for errors
5. Run `npm run lint` to check code quality
6. Run `npm run build` to verify production build

### Adding New Components
```bash
# 1. Create component file
touch src/components/NewSection.tsx

# 2. Add component code
# 3. Export from index
echo "export { NewSection } from './NewSection'" >> src/components/index.ts

# 4. Import in App.tsx
# 5. Add to page layout
```

### Adding shadcn/ui Components
```bash
# If you have shadcn CLI installed
npx shadcn-ui@latest add [component-name]

# Or manually create in src/components/ui/
```

## 🎨 Customization Guide

### Changing Colors
Edit `src/index.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;  /* Blue */
  --secondary: 210 40% 96.1%;    /* Light gray */
  /* ... other colors */
}
```

### Changing Content
Each component has its content inline:

```tsx
// Hero.tsx
const heading = "Get 5x More Google Reviews..."
const description = "Turn happy customers into..."

// Features.tsx
const features = [
  { title: "...", description: "..." },
  // ...
]
```

### Adding Sections
```tsx
// 1. Create component
export const NewSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4">
      {/* Content */}
    </div>
  </section>
)

// 2. Add to App.tsx
import { NewSection } from './components/NewSection'

function App() {
  return (
    <>
      <Hero />
      <NewSection />  {/* Add here */}
      <Features />
    </>
  )
}
```

## 📱 Responsive Breakpoints

Tailwind breakpoints used:
- `sm:` - 640px (small phones in landscape)
- `md:` - 768px (tablets)
- `lg:` - 1024px (laptops)
- `xl:` - 1280px (desktops)
- `2xl:` - 1536px (large desktops)

**Mobile-First Approach:**
```tsx
// Mobile: Full width, stack vertically
// Tablet: 2 columns
// Desktop: 3 columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

## 🔍 Debugging

### Common Issues

**1. TypeScript errors**
- Check path aliases in `tsconfig.json`
- Ensure `@/` points to `./src`

**2. Tailwind not working**
- Verify `tailwind.config.js` content paths
- Check `postcss.config.js` is present
- Restart dev server

**3. Components not found**
- Check import paths
- Verify file exports
- Check case sensitivity

**4. Build errors**
- Run `npm run lint` first
- Check TypeScript errors: `npx tsc --noEmit`
- Clear node_modules and reinstall

### Dev Tools
- React DevTools (browser extension)
- React Query DevTools (add to App.tsx)
- Tailwind CSS IntelliSense (VS Code)

## 🚢 Deployment

### Build Output
```bash
npm run build
# Creates /dist folder with:
# - index.html
# - assets/index-[hash].js
# - assets/index-[hash].css
```

### Deployment Platforms

**Vercel (Recommended)**
```bash
npm i -g vercel
vercel
```

**Netlify**
- Build command: `npm run build`
- Publish directory: `dist`

**GitHub Pages**
- Add `base: '/repo-name/'` to `vite.config.ts`
- Run build and push `dist/` folder

### Environment Variables
Create `.env` for API keys:
```
VITE_API_URL=https://api.reviewflow.com
VITE_WHATSAPP_API_KEY=your_key_here
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

## 📊 Performance Metrics

### Current Build Stats
- **HTML**: 0.66 KB (gzip: 0.39 KB)
- **CSS**: 28.97 KB (gzip: 5.63 KB)
- **JS**: 265.76 KB (gzip: 81.27 KB)
- **Build Time**: ~1.5s

### Optimization Tips
1. Use dynamic imports for heavy components
2. Lazy load images with loading="lazy"
3. Optimize images (WebP format)
4. Use CDN for assets
5. Enable compression (gzip/brotli)

## 🧪 Testing (Future)

### Recommended Tools
- **Vitest** - Unit tests
- **Testing Library** - Component tests
- **Playwright** - E2E tests
- **Lighthouse** - Performance audits

### Test Structure
```bash
src/
├── components/
│   ├── Hero.tsx
│   └── Hero.test.tsx
```

## 📚 Resources

### Documentation
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [React Query](https://tanstack.com/query/latest)
- [Zustand](https://docs.pmnd.rs/zustand)

### Design Inspiration
- [SaaS Landing Pages](https://saaslandingpage.com)
- [Landingfolio](https://landingfolio.com)
- [Dribbble - SaaS](https://dribbble.com/tags/saas)

---

**Last Updated**: November 2024  
**Version**: 1.0.0  
**Author**: Development Team

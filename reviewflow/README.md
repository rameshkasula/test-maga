# ReviewFlow - Automated WhatsApp Review Collection

ReviewFlow is a SaaS platform designed for small and local businesses to collect more positive reviews on Google through WhatsApp automation.

![ReviewFlow Landing Page](https://reviewflow.io/og-image.png)

## 🚀 Features

- **WhatsApp Review Automation** - Send personalized review requests with 98% open rate
- **Smart Review Routing** - Positive feedback → Google Review, Negative → Private dashboard
- **Auto-Scheduling** - Schedule messages after visits, purchases, or appointments
- **Customer Feedback Inbox** - All private feedback in one organized place
- **Review Analytics Dashboard** - Track reviews, sentiment trends, and conversion rates
- **Multi-User Team Access** - Add managers, staff, and admins with role-based permissions
- **Google Business Integration** - Track reviews in real-time
- **Multi-Language Support** - English, Hindi, Tamil, Telugu, Kannada, Malayalam

## 🛠 Tech Stack

- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4 with custom theme
- **UI Components:** Custom shadcn-inspired components
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Data Fetching:** TanStack React Query
- **Icons:** Lucide React

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/your-org/reviewflow.git

# Navigate to the project directory
cd reviewflow

# Install dependencies
npm install

# Start the development server
npm run dev
```

## 🏃‍♂️ Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 📁 Project Structure

```
reviewflow/
├── public/              # Static assets
│   └── favicon.svg      # App favicon
├── src/
│   ├── components/
│   │   ├── sections/    # Landing page sections
│   │   │   ├── Navigation.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Problem.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── DashboardPreview.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── FAQ.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/          # Reusable UI components
│   │       ├── accordion.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       └── card.tsx
│   ├── lib/
│   │   └── utils.ts     # Utility functions (cn helper)
│   ├── store/
│   │   └── app-store.ts # Zustand store
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # App entry point with providers
│   └── index.css        # Global styles and Tailwind config
├── index.html           # HTML template with SEO meta tags
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
└── README.md
```

## 🎨 Design System

### Colors

The app uses a custom color palette based on OKLCH color space:

- **Primary:** Emerald/Teal gradient (`oklch(0.55 0.2 160)`)
- **WhatsApp Green:** `oklch(0.65 0.17 145)`
- **Google Orange:** `oklch(0.7 0.2 50)`
- **Background:** Near-white (`oklch(0.99 0 0)`)

### Typography

Font: **Plus Jakarta Sans** - A modern, clean sans-serif font perfect for SaaS applications.

### Components

The project includes custom-built UI components inspired by shadcn/ui:

- `Button` - Multiple variants (default, outline, ghost, whatsapp, etc.)
- `Card` - Container component with hover effects
- `Badge` - Status and category indicators
- `Accordion` - Collapsible FAQ sections

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ⚡ Performance

- Optimized bundle size with code splitting
- Lazy-loaded images
- Efficient animations with Framer Motion
- CSS-based animations where possible

## 🌐 SEO

The landing page includes comprehensive SEO optimization:

- Semantic HTML structure
- Open Graph meta tags
- Twitter Card meta tags
- Proper heading hierarchy
- Descriptive alt text for images

## 📄 License

MIT License - feel free to use this template for your own projects.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ in India

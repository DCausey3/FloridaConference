# Next.js Migration Guide

This document outlines the conversion of the Florida Conference website from React Router to Next.js App Router.

## What Changed

### 1. **File Structure**
- **Before**: React SPA with `src/main.tsx` and `src/app/App.tsx` handling routing
- **After**: Next.js App Router with file-based routing in `src/app/`

### 2. **Key Changes**

#### Routing
- **Old**: React Router with `<BrowserRouter>`, `<Routes>`, and `<Route>` components
- **New**: Next.js file-based routing using `page.tsx` files

Example:
- `/` → `src/app/page.tsx` (Home)
- `/about` → `src/app/about/page.tsx`
- `/about/ame-church` → `src/app/about/ame-church/page.tsx`
- `/officers` → `src/app/officers/page.tsx`
- etc.

#### Link Navigation
- **Old**: `<Link to="/path">Text</Link>` from `react-router-dom`
- **New**: `<Link href="/path">Text</Link>` from `next/link`

All links have been updated throughout the application:
- `Header.tsx` - Navigation links now use `href` and `usePathname()`
- `Footer.tsx` - Footer links now use Next.js Link
- All page components - CTA and internal links updated
- `PanhandleMap.tsx` - Map component links updated

#### Layout Structure
- **Old**: `App.tsx` wrapped everything with Header/Footer
- **New**: `layout.tsx` wraps all pages with Header/Footer

The root layout (`src/app/layout.tsx`) now includes:
- HTML structure with metadata
- Header component
- Main content area
- Footer component
- Global styles

## Page Structure

### Root Pages
```
src/app/
├── page.tsx              → / (Home)
├── donate/
│   └── page.tsx         → /donate
├── officers/
│   └── page.tsx         → /officers
├── events/
│   └── page.tsx         → /events
├── churches/
│   └── page.tsx         → /churches
├── constitution/
│   └── page.tsx         → /constitution
├── about/
│   ├── page.tsx         → /about
│   ├── ame-church/
│   │   └── page.tsx     → /about/ame-church
│   └── lay-mission/
│       └── page.tsx     → /about/lay-mission
├── documentation/
│   └── page.tsx         → /documentation
├── resources/
│   └── page.tsx         → /resources
├── get-involved/
│   └── page.tsx         → /get-involved
├── contact/
│   └── page.tsx         → /contact
├── budget/
│   └── page.tsx         → /budget
└── layout.tsx           → Root layout wrapper
```

## Components Updated

### Client Components (with 'use client')
- `Header.tsx` - Uses `'use client'` for state management and `usePathname()`
- `PanhandleMap.tsx` - Uses state for county interactions

### Server Components (default)
- `Footer.tsx` - Pure presentational component
- All page components - Can be server components by default

## Dependencies

### Removed
- `react-router-dom` (v7.13.0)
- `react-router` (v7.13.0)

### Added/Updated
- `next` (^14.0.0)
- `react` (^18.3.1) - now in dependencies
- `react-dom` (^18.3.1) - now in dependencies

### TypeScript Support
- `@types/node` (^20.0.0)
- `@types/react` (^18.0.0)
- `@types/react-dom` (^18.0.0)

## Configuration Files

### tsconfig.json
- Already configured for Next.js with:
  - `"jsx": "react-jsx"`
  - Next.js plugin in compiler options
  - Path alias `@/*` mapping to `src/*`

### next.config.ts
- Basic Next.js config with:
  - `reactStrictMode: true`
  - Image optimization settings for remote patterns

### package.json
- Scripts now use Next.js commands:
  - `dev` → `next dev`
  - `build` → `next build`
  - `start` → `next start`

## Files to Keep in Sync

These files are no longer needed but remain in the repo:
- `src/app/App.tsx` - Can be deleted (was React Router wrapper)
- `src/main.tsx` - Can be deleted (was React DOM entry point)
- `vite.config.ts` - Can be deleted (Vite config, not used with Next.js)

## Running the Application

```bash
# Install dependencies
npm install
# or
pnpm install

# Development
npm run dev

# Production build
npm run build
npm run start
```

The app will be available at `http://localhost:3000`

## Next Steps

1. ✅ Install dependencies: `npm install` or `pnpm install`
2. ✅ Run development server: `npm run dev`
3. ✅ Test all routes to ensure navigation works
4. ✅ Check that Header and Footer render on all pages
5. ✅ Deploy to production

## Notes

- All page content is preserved from the original React implementation
- Styling (Tailwind CSS) remains unchanged
- Component structure is maintained
- All external dependencies (Radix UI, Lucide Icons, etc.) are compatible with Next.js


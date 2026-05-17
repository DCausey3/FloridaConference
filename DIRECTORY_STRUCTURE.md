# Next.js Directory Structure

```
Florida Conference/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 ← Root layout (Header, Footer wrapper)
│   │   ├── page.tsx                   ← Home page (/)
│   │   ├── donate/
│   │   │   └── page.tsx               ← /donate
│   │   ├── officers/
│   │   │   └── page.tsx               ← /officers
│   │   ├── events/
│   │   │   └── page.tsx               ← /events
│   │   ├── churches/
│   │   │   └── page.tsx               ← /churches
│   │   ├── constitution/
│   │   │   └── page.tsx               ← /constitution
│   │   ├── about/
│   │   │   ├── page.tsx               ← /about
│   │   │   ├── ame-church/
│   │   │   │   └── page.tsx           ← /about/ame-church
│   │   │   └── lay-mission/
│   │   │       └── page.tsx           ← /about/lay-mission
│   │   ├── documentation/
│   │   │   └── page.tsx               ← /documentation
│   │   ├── resources/
│   │   │   └── page.tsx               ← /resources
│   │   ├── get-involved/
│   │   │   └── page.tsx               ← /get-involved
│   │   ├── contact/
│   │   │   └── page.tsx               ← /contact
│   │   ├── budget/
│   │   │   └── page.tsx               ← /budget
│   │   ├── components/
│   │   │   ├── Header.tsx             ← Navigation header (CLIENT)
│   │   │   ├── Footer.tsx             ← Footer component
│   │   │   ├── Logo.tsx
│   │   │   ├── PanhandleMap.tsx       ← Map component (CLIENT)
│   │   │   ├── figma/
│   │   │   │   └── ImageWithFallback.tsx
│   │   │   └── ui/
│   │   │       ├── accordion.tsx
│   │   │       ├── alert.tsx
│   │   │       ├── button.tsx
│   │   │       ├── card.tsx
│   │   │       ├── ... (other UI components)
│   │   │       └── utils.ts
│   │   ├── pages/
│   │   │   ├── Home.tsx               ← Page component (imported by page.tsx)
│   │   │   ├── About.tsx
│   │   │   ├── AboutAME.tsx
│   │   │   ├── AboutLay.tsx
│   │   │   ├── Officers.tsx
│   │   │   ├── Events.tsx
│   │   │   ├── Churches.tsx
│   │   │   ├── Constitution.tsx
│   │   │   ├── Documentation.tsx
│   │   │   ├── Resources.tsx
│   │   │   ├── GetInvolved.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Donate.tsx
│   │   │   └── Budget.tsx
│   │   ├── styles/
│   │   │   ├── globals.css
│   │   │   ├── index.css
│   │   │   └── default_theme.css
│   │   ├── imports/
│   │   │   └── pasted_text/
│   │   │       └── florida-conference-website-red.md
│   │   └── main.tsx                   ← ⚠️ NO LONGER USED (can delete)
│   ├── App.tsx                        ← ⚠️ NO LONGER USED (can delete)
│   └── main.tsx                       ← ⚠️ NO LONGER USED (can delete)
├── public/                            ← Static assets
├── next.config.ts                     ← Next.js configuration
├── tsconfig.json                      ← TypeScript configuration (updated for Next.js)
├── postcss.config.mjs                 ← Tailwind CSS config
├── tailwind.config.js                 ← Tailwind CSS config
├── package.json                       ← Dependencies (updated)
├── package-lock.json
├── .gitignore                         ← Git ignore (updated for Next.js)
├── NEXTJS_MIGRATION.md                ← 📚 Migration guide
├── CONVERSION_COMPLETE.md             ← 📚 Conversion summary
├── QUICK_START.sh                     ← 📚 Quick start instructions
├── README.md                          ← Project README
└── vite.config.ts                     ← ⚠️ NO LONGER USED (can delete)
```

## Key Changes

### ✅ New Files
- `src/app/layout.tsx` - Root layout with Header/Footer
- 14 `src/app/*/page.tsx` files - Route pages
- `NEXTJS_MIGRATION.md` - Detailed guide
- `CONVERSION_COMPLETE.md` - Conversion summary
- `QUICK_START.sh` - Quick start script

### 🔄 Updated Files
- `package.json` - Dependencies updated
- `tsconfig.json` - Next.js plugin added
- `src/app/components/Header.tsx` - Client component with usePathname
- `src/app/components/Footer.tsx` - Updated Link components
- All page components - Link updated from react-router to next/link

### ⚠️ No Longer Needed (Can Be Deleted)
- `src/app/App.tsx` - React Router wrapper
- `src/main.tsx` - React DOM entry point
- `vite.config.ts` - Vite configuration

## Navigation Structure

Every route corresponds to a file path:

```
Route          →  File Path
─────────────────────────────────────────
/              →  src/app/page.tsx
/donate        →  src/app/donate/page.tsx
/officers      →  src/app/officers/page.tsx
/events        →  src/app/events/page.tsx
/churches      →  src/app/churches/page.tsx
/constitution  →  src/app/constitution/page.tsx
/about         →  src/app/about/page.tsx
/about/ame-church     →  src/app/about/ame-church/page.tsx
/about/lay-mission    →  src/app/about/lay-mission/page.tsx
/documentation →  src/app/documentation/page.tsx
/resources     →  src/app/resources/page.tsx
/get-involved  →  src/app/get-involved/page.tsx
/contact       →  src/app/contact/page.tsx
/budget        →  src/app/budget/page.tsx
```

This is the Next.js App Router file-based routing system!


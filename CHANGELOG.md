# Changelog

All notable changes to the Cognitive Enhancement website will be documented in this file.

## [2.2.0] - 2026-01-21

### Added
- **Scroll to Top on Navigation** - Pages now automatically scroll to top when navigating between routes
- **Meditation Pillar Page** (`/foundations/meditation`) - New page covering attention training through meditation
- **Social Interaction Pillar Page** (`/foundations/social`) - New page on cognitive benefits of meaningful social engagement
- **Terms & Definitions** - Added neuroplasticity, neuron, stimulus terminology from community docs

### Changed
- **Renamed "Foundations" to "The 5 Pillars"** - Updated across all navigation, headers, footers, and content
- **Homepage Pillars Section** - Now displays all 5 pillars in a responsive grid instead of just 3
- **"View All" → "View Details"** - Updated CTA text on homepage pillars section
- **Navigation Dropdowns** - Added Meditation and Social Interaction to the 5 Pillars dropdown
- **Footer Links** - Updated to include all 5 pillars
- **FAQ Categories** - Renamed "Foundations" category to "The 5 Pillars", added meditation FAQ
- **Breadcrumbs** - All pillar subpages now show "The 5 Pillars" in breadcrumb

### Technical
- Created `ScrollToTop` component using React Router's `useLocation` hook
- Added new routes for `/foundations/meditation` and `/foundations/social`

---

## [2.1.0] - 2026-01-21

### Added
- **Vercel SPA Routing Fix** - Added `vercel.json` configuration to properly handle client-side routing on Vercel deployments (fixes 404 errors on page refresh)
- **Custom Favicon & Branding** - Replaced default favicon with custom neural brain logo
- **Interactive Training Log** - Users can now input their own training data:
  - Add/remove training sessions
  - Log session type, duration, and metrics
  - Track foundations (sleep, exercise)
  - Note real-world transfer observations
  - View calculated daily stats

### Changed
- **Light Mode Color Scheme** - Completely redesigned for a sophisticated warm aesthetic:
  - Rich amber-gold accents instead of generic blue
  - Warm taupe backgrounds with better contrast
  - Professional color balance matching the dark mode quality
  
- **Methods Page Redesign**
  - Enhanced principle cards with gradient icons
  - Better visual hierarchy with feature-card styling
  - Neural pattern backgrounds
  
- **Tools Page Redesign**
  - Structured training stack section with icons
  - Enhanced tool cards with hover effects
  - Better organized beginner/intermediate/advanced progression
  
- **FAQ Page Redesign**
  - Category icons for visual organization
  - Enhanced accordion styling with hover states
  - Improved CTA section with Discord link
  
- **Community Page Redesign**
  - Bold Discord CTA with gradient background
  - Feature cards with animated icons
  - Philosophy principles grid
  - "Built by Practitioners" section
  
- **Foundations Page Redesign**
  - Color-coded foundation cards (sleep, nutrition, exercise)
  - Visual hierarchy improvement
  - Interactive hierarchy section with numbered steps

### Removed
- All references to "Lovable" branding from HTML meta tags and index.html
- Default Lovable favicon and OpenGraph images

### Technical
- Updated light mode CSS variables for richer, warmer palette
- Added vercel.json for SPA fallback routing
- Made Training Log fully interactive with React state management

---

## [2.0.0] - 2026-01-21

### Added
- **Dark Mode Toggle** - Default dark theme with toggleable light mode, persisted in localStorage
- **Training Log Template Page** (`/training-log`) - Comprehensive example showing how to track daily cognitive training

### Changed
- **Complete Visual Redesign** - "Neural Laboratory" aesthetic
  - New typography: JetBrains Mono for headings, Inter for body
  - Refined dark-first color palette with electric amber accent
  - Deep space backgrounds with warm accent glows
  - Enhanced glassmorphism navigation and components

---

## [1.0.0] - 2026-01-20

### Added
- Initial website creation
- PROJECT_CONTEXT.md for full project documentation
- Custom design system with scientific, dignified aesthetic
- Complete site structure with multi-page navigation
- All official tool links integrated

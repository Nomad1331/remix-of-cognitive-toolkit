# Changelog

All notable changes to the Cognitive Enhancement website will be documented in this file.

## [1.1.0] - 2026-01-21

### Added
- **FAQ page** (`/faq`) with comprehensive Q&A organized by category
  - Getting Started questions
  - Training Methods details
  - Evidence & Results information
  - Foundations guidance
  - Community information
  - All content derived from community Discord discussions
  
- **Getting Started guide** (`/getting-started`) with 30-day training plan
  - Week-by-week progression
  - Quick start instructions
  - Sample daily routine
  - Common mistakes to avoid
  - Essential resource links

### Changed
- **Complete visual redesign** with enhanced aesthetics
  - New color palette: warm paper tones with teal-slate primary and copper/amber accent
  - Added subtle background patterns (neural network motifs)
  - Decorative gradient orbs and visual depth
  - Enhanced card hover effects with accent highlights
  - New accent-line decorative element
  - Improved button shadows and hover states
  
- **Homepage hero section** completely redesigned
  - Added animated badge with community status
  - Decorative background patterns and gradient blurs
  - Interactive stat cards with icons
  - Improved visual hierarchy with section labels
  - Enhanced CTA buttons with shadows
  
- **Navigation improvements**
  - Added Get Started and FAQ to main navigation
  - Enhanced dropdown styling with accent borders
  - Improved mobile navigation with better visual indicators
  - Logo with gradient background

### Technical
- Extended CSS design tokens with new semantic colors
- Added hero-gradient, neural-pattern, accent-line utility classes
- Improved animation timing and easing
- Added new keyframe animations (slideUp)
- Enhanced border-radius consistency (more rounded corners)

---

## [1.0.0] - 2026-01-20

### Added
- Initial website creation
- PROJECT_CONTEXT.md for full project documentation
- Custom design system with scientific, dignified aesthetic
  - Deep slate and warm paper color palette
  - IBM Plex Mono for headings, system fonts for body
  - Semantic CSS tokens throughout
- Complete site structure with multi-page navigation:
  - Home page with community overview
  - Methods section (Working Memory, Reasoning, Attention)
  - Foundations section (Sleep, Nutrition, Exercise)
  - Tools page with all free training applications
  - Community page with Discord integration info
  - Resources page
- Responsive navigation with dropdown menus
- All official tool links integrated:
  - CCT, N-Back, RRT (Syllogimous & Cogncels)
  - Aposner, 3D-MOT, UFOV
- Footer with community ethos
- SEO meta tags and semantic HTML
- Framer Motion animations (subtle, purposeful)

### Design Decisions
- No Neurevo references (deprecated)
- Anti-woo, evidence-based tone throughout
- "Lab notebook meets quiet ambition" aesthetic
- Utility-first design - no filler content
- Multi-page structure instead of single long page

### Technical
- React Router for multi-page navigation
- Tailwind CSS with extended design tokens
- Component-based architecture
- TypeScript throughout

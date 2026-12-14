╔═════════════════════════════════════════════════════════════════════════════════════════╗
║  TARGET: Diamond Beauty Studio - RECOMMENDED DESIGN SYSTEM                              ║
╚═════════════════════════════════════════════════════════════════════════════════════════╝
┌─────────────────────────────────────────────────────────────────────────────────────────┐
├─── PATTERN ─────────────────────────────────────────────────────────────────────────────┤
│  Name: Scroll-Triggered Storytelling                                                    │
│     Conversion: Keep the narrative understandable without scroll-driven effects. Use    │
│     progress indicator. Mobile: simplify animations. Keep DOM reading order complete;   │
│     disable parallax and scroll-scrub under reduced motion. Pause scroll animation      │
│     when offscreen or hidden and render each chapter in its final readable state under  │
│     reduced motion.                                                                     │
│     CTA: End of each chapter (mini) + Final climax CTA                                  │
│     Sections:                                                                           │
│       1. Intro hook                                                                     │
│       2. Chapter 1 (problem)                                                            │
│       3. Chapter 2 (journey)                                                            │
│       4. Chapter 3 (solution)                                                           │
│       5. Climax CTA                                                                     │
├─── STYLE ───────────────────────────────────────────────────────────────────────────────┤
│  Name: Motion-Driven                                                                    │
│     Mode Support: Light supported | Dark supported                                      │
│     Keywords: Animation-heavy, microinteractions, smooth transitions, scroll effects,   │
│     parallax, entrance anim, page transitions                                           │
│     Best For: Portfolio sites, storytelling platforms, interactive experiences,         │
│     entertainment apps, creative, SaaS                                                  │
│     Performance: cost:low|drivers:none | Accessibility:                                 │
│     risk:conditional|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion   │
├─── COLORS ──────────────────────────────────────────────────────────────────────────────┤
│     Primary:           #18181B    (--color-primary)                                     │
│     On Primary:        #FFFFFF    (--color-on-primary)                                  │
│     Secondary:         #27272A    (--color-secondary)                                   │
│     On Secondary:      #FFFFFF    (--color-on-secondary)                                │
│     Accent/CTA:        #F8FAFC    (--color-accent)                                      │
│     On Accent/CTA:     #0F172A    (--color-on-accent)                                   │
│     Background:        #000000    (--color-background)                                  │
│     Foreground:        #FAFAFA    (--color-foreground)                                  │
│     Card:              #0C0C0C    (--color-card)                                        │
│     Card Foreground:   #FAFAFA    (--color-card-foreground)                             │
│     Muted:             #181818    (--color-muted)                                       │
│     Muted Foreground:  #94A3B8    (--color-muted-foreground)                            │
│     Border:            #3F3F46    (--color-border)                                      │
│     Destructive:       #EF4444    (--color-destructive)                                 │
│     On Destructive:    #000000    (--color-on-destructive)                              │
│     Ring:              #FFFFFF    (--color-ring)                                        │
│     Notes: Pure black + white contrast                                                  │
├─── TYPOGRAPHY ──────────────────────────────────────────────────────────────────────────┤
│  Archivo / Space Grotesk                                                                │
│     Mood: minimal, portfolio, designer, creative, clean, artistic                       │
│     Best For: Design portfolios, creative professionals, minimalist brands              │
│     Google Fonts:                                                                       │
│     https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600;700&family=S  │
│     pace+Grotesk:wght@300;400;500;600;700&display=swap                                  │
│     CSS Import: @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@...  │
├─── KEY EFFECTS ─────────────────────────────────────────────────────────────────────────┤
│     Scroll anim (Intersection Observer), hover (300-400ms), entrance, parallax (3-5     │
│     layers), page transitions                                                           │
├─── AVOID ───────────────────────────────────────────────────────────────────────────────┤
│     Heavy text + Poor image showcase                                                    │
├─── PRE-DELIVERY CHECKLIST ──────────────────────────────────────────────────────────────┤
│     [ ] No emojis as icons (use SVG: Heroicons/Lucide)                                  │
│     [ ] cursor-pointer on all clickable elements                                        │
│     [ ] Hover states with smooth transitions (150-300ms)                                │
│     [ ] Light mode: text contrast 4.5:1 minimum                                         │
│     [ ] Focus states visible for keyboard nav                                           │
│     [ ] prefers-reduced-motion respected                                                │
│     [ ] Responsive: 375px, 768px, 1024px, 1440px                                        │
└─────────────────────────────────────────────────────────────────────────────────────────┘

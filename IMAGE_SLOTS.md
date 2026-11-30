# Image Slots & Stock Photo Guide

All image slots are rendered via `src/components/ui/SiteImage.tsx`. Until approved stock photos are placed in `public/images/` and wired to the `src` prop, each slot renders a clean, branded placeholder.

> **Content Guideline:** Biohazard imagery must remain **non-graphic and dignified**—no blood, injuries, bodies, weapons, or distressed people. Prefer PPE-clad technicians, clean finished interiors, commercial equipment, and calm architectural exteriors.

| Slot ID | Page / Section | Aspect Ratio | Suggested Stock Search Phrase |
|---|---|---|---|
| `home-hero` | Home Hero | `4:3` | `technician in protective suit in clean hallway` or `modern clean home interior natural light` |
| `home-service-areas` | Home Service Areas Teaser | `4:3` | `commercial skyline and global logistics map clean minimal` |
| `about-firm` | About Hero | `4:3` | `modern corporate office building exterior daylight` |
| `brokerage-hero` | Brokerage & Financing Hero | `4:3` | `business handshake over contract modern office` |
| `service-crime-scene` | Crime Scene Cleanup | `4:3` | `restoration technician in PPE preparing containment barrier` |
| `service-blood-fluid` | Blood & Bodily Fluid Cleanup | `4:3` | `clean restored residential hallway after sanitization` |
| `service-unattended-death` | Unattended Death Cleanup | `4:3` | `calm freshly restored living room natural light` |
| `service-hoarding` | Hoarding Cleanup | `4:3` | `organized bright residential room clean floor` |
| `service-sewage` | Sewage & Contamination Cleanup | `4:3` | `commercial dehumidifier and air mover restoration equipment` |
| `service-infectious-disease` | Infectious Disease Decontamination | `4:3` | `clean modern office interior disinfected desks` |
| `service-hazardous-waste` | Hazardous Waste Removal | `4:3` | `safety containment containers in clean facility` |
| `service-commercial-biohazard` | Commercial Biohazard Cleaning | `4:3` | `modern commercial office building exterior` |
| `service-drywall` | Drywall Cleaning | `4:3` | `clean smooth painted interior drywall room` |

## Brand Assets (`public/brand/`)
- `public/brand/logo-360.png` — Client's circular "360" logo (never redraw, recolor, or stretch).
- `public/brand/iicrc-certification.jpg` — Client's IICRC good-standing excerpt (TODO: swap in full certificate once provided and confirm IICRC marketing usage rules).
- `public/brand/favicon.svg` & `public/brand/apple-touch-icon.png` — Generated from the 360 brand mark.

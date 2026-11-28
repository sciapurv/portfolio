# Apurv Singh — Personal Portfolio (V7)

A responsive, GitHub Pages-ready personal portfolio built with HTML, CSS and vanilla JavaScript.

## Professional identity

- **Apurv Singh** — Technology Entrepreneur & Product Builder.
- **MyShieldLabs Pvt. Ltd.** — Co-Founder & CEO. On the public homepage, this exact designation appears only in the MyShieldLabs company card and the Journey timeline.
- **Beckkon Systems Pvt. Ltd.** — Hardware Design & Development Engineer, Core Team.
- **Education:** B.Tech, Electronics & Communication Engineering — Ashoka Institute of Technology and Management (2026–2030 expected).

## Preview locally

From this folder, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub Pages

For the personal URL `https://sciapurv.github.io`, create a public repository named `sciapurv.github.io` and upload the **contents** of this folder into the repository root.

Then open **Settings → Pages → Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, and save.

The website uses relative asset paths and includes `.nojekyll`.

## V6 foundation and interactions

- Reworked the hero name into separate line boxes to prevent the “Apurv / Singh” lines from colliding at desktop and mobile sizes.
- Removed repeated founder-title callouts. The exact “Co-Founder & CEO” designation is shown only in the MyShieldLabs company card and Journey timeline.
- Standardised the MyShieldLabs and Beckkon logo panels to the same fixed dimensions so both company cards align evenly.
- Added the Beckkon B. monogram as a local SVG, based on the white B. mark visible in the supplied company-card reference image. Replace `assets/images/beckkon-mark.svg` with the official vector/transparent logo asset if a standalone master file is available.
- Added pointer-following light and restrained 3D tilt to the six-step “From problem to product” cards.
- Added a scroll-progress rail, active milestone highlight, and pointer-responsive light to the Journey timeline.
- Added pointer-following light, card tilt, icon motion and tag transitions to the “The work behind the outcome” capability cards.
- Preserved Lenis smooth scrolling, section reveals, the floating product visual, company/project-card transitions and the reading-progress indicator.
- Touch devices avoid hover-only pointer effects. `prefers-reduced-motion` is respected; native scrolling remains available if the optional Lenis CDN is unavailable.

## Design system

- Main section backgrounds use Ice White (`#F0F4F8`) and Midnight Navy (`#0D1B2A`).
- Other MyShieldLabs palette colours are reserved for text, accents, borders, icons and interactive states.
- Glass surfaces are used selectively for navigation, project/company cards, timeline cards and contact information.

## Main sections

Home · Personal Statement · Leadership & Professional Experience · Selected Work · About · Approach · Journey · Capabilities · Contact.

## Project pages

- `projects/her-safewalk.html` — MyShieldLabs personal-safety product in development.
- `projects/bionic-arm-v2.html` — wireless glove-controlled robotic-hand prototype.
- `projects/mdl-26.html` — educational computer-vision tracking and pan–tilt robotics prototype. Weapon/firing functionality is intentionally not presented.
- `projects/scimorse.html` — portable ESP32 Morse-code trainer and communicator.
- `projects/see-drive.html` — secondary hardware integration prototype; public description remains conservative while integration work continues.

## Images and brand assets

- `assets/images/apurv-singh-portrait.webp` — portrait supplied by Apurv. Original image dimensions: 400 × 400 px (1:1).
- `assets/images/myshieldlabs-logo-white.png` — supplied white MyShieldLabs logo with transparent background, used on Midnight Navy.
- `assets/images/beckkon-mark.svg` — clean local Beckkon B. monogram used in the company card.
- Public YouTube thumbnails are used for Bionic Arm V2, MDL-26 and SCiMORSE. Replace with approved local project photographs when available.

## CV

`assets/docs/Apurv-Singh-Demo-CV.pdf` is a temporary sample for layout review only. It is visibly marked as a demo and is not for job applications. Replace it with the final CV before professional use.

## Before publishing

1. Replace the demo CV with a verified final CV.
2. Review public contact details, especially the phone number.
3. Confirm all Beckkon project imagery and information are approved for public display.
4. Replace the Beckkon B. monogram SVG with the official standalone logo if a master logo file is available.
5. Add school name and dates if you want the school education entry to be more specific.
6. Replace public video thumbnails with local project images if desired.
7. Check the site at desktop, tablet and mobile widths after deployment.


## V7 timeline and site-wide cursor glow

- Precisely aligned the Journey rail and milestone dots on one shared centre axis.
- Added an opaque Ice White knockout halo behind each dot so the rail does not show through the marker.
- Increased the final timeline card's bottom padding so its border has clear breathing room beneath the description.
- Added a smooth, pointer-following blue glow across the page sections, header and footer. The light eases behind the pointer and stays behind the section content.
- Kept touch devices free of hover-only glow and respected `prefers-reduced-motion`.
- All previous V6 page structure, content, project pages, portrait, logos, scroll smoothing and animations are retained.

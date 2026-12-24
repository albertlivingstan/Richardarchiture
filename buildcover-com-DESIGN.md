# Cover — Design Reference

Schema: Design Details DESIGN.md v3.2
Source: https://buildcover.com/
Captured: 2026-12-03
CSS measured: 2026-12-03T19:30:53.226Z at 1440×1000 — https://buildcover.com/
Values come from computed CSS; role labels are AI judgments. Live CSS may differ from an older screenshot.
Status: AI analysed; curator review pending
Rubric: 3.2
Observer: google/gemini-3.1-pro-preview
Judge: claude-sonnet-5

## Design direction

Cover's website employs an editorial and minimal design style, characterized by a refined serif and sans-serif typographic pairing, generous white space, and a monochromatic palette accentuated by high-quality architectural photography. The layout uses a strict grid with rounded-corner image cards and a dark-mode footer that contrasts with the clean, light primary canvas.

## Classification

- Industry: real-estate
- Site type: Landing
- Business model: Not identified
- Styles: minimal, editorial, photographic
- Platform: Custom code
- Technology: Not identified

## Typography

- Display: FK Roman Standard — weight 400; size 40px; line-height 48px; tracking -1.2px; Regular (95% role confidence, computed values)
- Heading: ABC Diatype — weight 400; size 22px; line-height 28.6px; tracking -0.2px; Regular (85% role confidence, computed values)
- Body: ABC Diatype — weight 400; size 16px; line-height 20.8px; tracking -0.3px; Regular (90% role confidence, computed values)

## Functional palette

- Canvas — canvas #FFFFFF: color-1: computed rgb(255, 255, 255); AI role: rgb(255, 255, 255) is the primary background color for most sections of the page. (95% role confidence, computed values)
- Text — text #202020: color-2: computed rgb(32, 32, 32); AI role: rgb(32, 32, 32) is the primary dark text color used on the light canvas. (95% role confidence, computed values)
- Surface — surface #292829: color-3: computed rgb(41, 40, 41); AI role: rgb(41, 40, 41) is used as the background for the dark footer and the sticky process section. (90% role confidence, computed values)
- Primary Action — primary action #808076: color-5: computed rgb(128, 128, 118); AI role: rgb(128, 128, 118) is used for the background of primary buttons like 'Get Started' and 'Explore Features'. (85% role confidence, computed values)
- Muted Text — muted text #7E7E7E: color-10: computed rgb(126, 126, 126); AI role: rgb(126, 126, 126) is used for less prominent text like the 'Subscribe' label in the footer. (80% role confidence, computed values)
- Muted Text — muted text #BFC0BC: color-7: computed rgb(191, 192, 188); AI role: rgb(191, 192, 188) is used for the 'Featured in' heading and press logos. (80% role confidence, computed values)

## Exact computed CSS inventory

The browser extracted these declarations from rendered DOM at capture time. They are facts, not visual guesses. Image and video pixels are outside this inventory.

### Font configurations

```json
[
  {
    "id": "font-1",
    "family": "ABC Diatype",
    "fontStack": "\"ABC Diatype\", Helvetica, Arial, sans-serif",
    "weight": "400",
    "size": "16px",
    "lineHeight": "20.8px",
    "letterSpacing": "-0.3px",
    "traits": "Regular",
    "count": 3,
    "contexts": [
      {
        "tag": "h1",
        "text": "Featured in",
        "top": 2370,
        "property": "font"
      },
      {
        "tag": "div",
        "text": "Black Steel Exterior + Wood Facade",
        "top": 3620,
        "property": "font"
      },
      {
        "tag": "div",
        "text": "White Steel Exterior",
        "top": 3620,
        "property": "font"
      }
    ]
  },
  {
    "id": "font-2",
    "family": "FK Roman Standard",
    "fontStack": "\"FK Roman Standard\", Times, \"Times New Roman\", serif",
    "weight": "400",
    "size": "40px",
    "lineHeight": "48px",
    "letterSpacing": "-1.2px",
    "traits": "Regular",
    "count": 13,
    "contexts": [
      {
        "tag": "p",
        "text": "A beautifully simple way to build.",
        "top": 475,
        "property": "font"
      },
      {
        "tag": "p",
        "text": "We design custom, architect-grade spaces and build them in weeks, not years.",
        "top": 1200,
        "property": "font"
      },
      {
        "tag": "p",
        "text": "Designed to blend in, naturally stands out.",
        "top": 2687,
        "property": "font"
      }
    ]
  },
  {
    "id": "font-3",
    "family": "ABC Diatype",
    "fontStack": "\"ABC Diatype\", Helvetica, Arial, sans-serif",
    "weight": "400",
    "size": "22px",
    "lineHeight": "28.6px",
    "letterSpacing": "-0.2px",
    "traits": "Regular",
    "count": 4,
    "contexts": [
      {
        "tag": "p",
        "text": "Large expanses of glass connect you with nature.",
        "top": 4202,
        "property": "font"
      },
      {
        "tag": "p",
        "text": "Configurable storage systems offer ample space to declutter.",
        "top": 4202,
        "property": "font"
      },
      {
        "tag": "p",
        "text": "Built with a durable steel structure for safety and longevity.",
        "top": 4202,
        "property": "font"
      }
    ]
  },
  {
    "id": "font-4",
    "family": "ABC Diatype",
    "fontStack": "\"ABC Diatype\", Helvetica, Arial, sans-serif",
    "weight": "300",
    "size": "14px",
    "lineHeight": "14px",
    "letterSpacing": "normal",
    "traits": "Regular",
    "count": 13,
    "contexts": [
      {
        "tag": "div",
        "text": "Instagram",
        "top": 11357,
        "property": "font"
      },
      {
        "tag": "div",
        "text": "X (Twitter)",
        "top": 11407,
        "property": "font"
      },
      {
        "tag": "div",
        "text": "Get in Touch",
        "top": 11457,
        "property": "font"
      }
    ]
  },
  {
    "id": "font-5",
    "family": "ABC Diatype",
    "fontStack": "\"ABC Diatype\", Helvetica, Arial, sans-serif",
    "weight": "400",
    "size": "14px",
    "lineHeight": "16.8px",
    "letterSpacing": "normal",
    "traits": "Regular",
    "count": 8,
    "contexts": [
      {
        "tag": "div",
        "text": "Explore Features",
        "top": 84,
        "property": "font"
      },
      {
        "tag": "div",
        "text": "Our Process",
        "top": 84,
        "property": "font"
      },
      {
        "tag": "div",
        "text": "Get Started",
        "top": 84,
        "property": "font"
      }
    ]
  },
  {
    "id": "font-6",
    "family": "ABC Diatype",
    "fontStack": "\"ABC Diatype\", Helvetica, Arial, sans-serif",
    "weight": "300",
    "size": "14px",
    "lineHeight": "18.2px",
    "letterSpacing": "normal",
    "traits": "Regular",
    "count": 8,
    "contexts": [
      {
        "tag": "div",
        "text": "Newsletter",
        "top": 11584,
        "property": "font"
      },
      {
        "tag": "span",
        "text": "Subscribe",
        "top": 11602,
        "property": "font"
      },
      {
        "tag": "strong",
        "text": "Cover Technologies Inc.",
        "top": 11759,
        "property": "font"
      }
    ]
  },
  {
    "id": "font-7",
    "family": "ABC Diatype",
    "fontStack": "\"ABC Diatype\", Helvetica, Arial, sans-serif",
    "weight": "400",
    "size": "41.2px",
    "lineHeight": "49.4px",
    "letterSpacing": "-1.2px",
    "traits": "Regular",
    "count": 6,
    "contexts": [
      {
        "tag": "strong",
        "text": "way to build",
        "top": 479,
        "property": "font"
      },
      {
        "tag": "strong",
        "text": "and build them in weeks, not years.",
        "top": 1252,
        "property": "font"
      },
      {
        "tag": "strong",
        "text": "naturally stands out.",
        "top": 2739,
        "property": "font"
      }
    ]
  },
  {
    "id": "font-8",
    "family": "ABC Diatype",
    "fontStack": "\"ABC Diatype\", Helvetica, Arial, sans-serif",
    "weight": "400",
    "size": "14px",
    "lineHeight": "14px",
    "letterSpacing": "-0.3px",
    "traits": "Regular",
    "count": 3,
    "contexts": [
      {
        "tag": "li",
        "text": "Kitchen",
        "top": 1445,
        "property": "font"
      },
      {
        "tag": "li",
        "text": "Living Room",
        "top": 1445,
        "property": "font"
      },
      {
        "tag": "li",
        "text": "Bathroom",
        "top": 1445,
        "property": "font"
      }
    ]
  }
]
```

### Color configurations

```json
[
  {
    "id": "color-1",
    "hex": "#FFFFFF",
    "alpha": 1,
    "cssValue": "rgb(255, 255, 255)",
    "count": 62,
    "contexts": [
      {
        "tag": "body",
        "text": "Supporting fire rebuilds with custom, all-steel homes. See inside the Palisades' first rebuild. Expl",
        "top": 0,
        "property": "background"
      },
      {
        "tag": "path",
        "text": "",
        "top": 100,
        "property": "svg-fill"
      },
      {
        "tag": "div",
        "text": "Explore Features",
        "top": 84,
        "property": "text"
      }
    ]
  },
  {
    "id": "color-2",
    "hex": "#202020",
    "alpha": 1,
    "cssValue": "rgb(32, 32, 32)",
    "count": 14,
    "contexts": [
      {
        "tag": "div",
        "text": "",
        "top": 0,
        "property": "background"
      },
      {
        "tag": "path",
        "text": "",
        "top": 910,
        "property": "svg-fill"
      },
      {
        "tag": "p",
        "text": "We design custom, architect-grade spaces and build them in weeks, not years.",
        "top": 1200,
        "property": "text"
      }
    ]
  },
  {
    "id": "color-3",
    "hex": "#292829",
    "alpha": 1,
    "cssValue": "rgb(41, 40, 41)",
    "count": 2,
    "contexts": [
      {
        "tag": "div",
        "text": "Introductory Call Site Visit Design Permitting Manufacturing Installation Move-in",
        "top": 6293,
        "property": "background"
      },
      {
        "tag": "footer",
        "text": "Instagram X (Twitter) Get in Touch Explore Features Our Process Projects Our Story Careers Fire Rebu",
        "top": 11138,
        "property": "background"
      }
    ]
  },
  {
    "id": "color-4",
    "hex": "#E6E6E4",
    "alpha": 1,
    "cssValue": "rgb(230, 230, 228)",
    "count": 1,
    "contexts": [
      {
        "tag": "div",
        "text": "",
        "top": 6293,
        "property": "background"
      }
    ]
  },
  {
    "id": "color-5",
    "hex": "#808076",
    "alpha": 1,
    "cssValue": "rgb(128, 128, 118)",
    "count": 4,
    "contexts": [
      {
        "tag": "div",
        "text": "Get Started",
        "top": 66,
        "property": "control-background"
      },
      {
        "tag": "a",
        "text": "Explore Features",
        "top": 2836,
        "property": "control-background"
      }
    ]
  },
  {
    "id": "color-6",
    "hex": "#E45B5B",
    "alpha": 1,
    "cssValue": "rgb(228, 91, 91)",
    "count": 1,
    "contexts": [
      {
        "tag": "div",
        "text": "Subscribe",
        "top": 11584,
        "property": "::after-background"
      }
    ]
  },
  {
    "id": "color-7",
    "hex": "#BFC0BC",
    "alpha": 1,
    "cssValue": "rgb(191, 192, 188)",
    "count": 23,
    "contexts": [
      {
        "tag": "h1",
        "text": "Featured in",
        "top": 2370,
        "property": "text"
      },
      {
        "tag": "path",
        "text": "",
        "top": 2457,
        "property": "svg-fill"
      }
    ]
  },
  {
    "id": "color-8",
    "hex": "#000000",
    "alpha": 0.4,
    "cssValue": "rgba(0, 0, 0, 0.4)",
    "count": 1,
    "contexts": [
      {
        "tag": "ul",
        "text": "Kitchen Living Room Bathroom",
        "top": 1424,
        "property": "background"
      }
    ]
  },
  {
    "id": "color-9",
    "hex": "#7E7E77",
    "alpha": 0.30196078431372547,
    "cssValue": "rgba(127, 127, 118, 0.3)",
    "count": 2,
    "contexts": [
      {
        "tag": "a",
        "text": "Explore Features",
        "top": 66,
        "property": "control-background"
      }
    ]
  },
  {
    "id": "color-10",
    "hex": "#7E7E7E",
    "alpha": 1,
    "cssValue": "rgb(126, 126, 126)",
    "count": 23,
    "contexts": [
      {
        "tag": "li",
        "text": "Instagram",
        "top": 11338,
        "property": "border"
      },
      {
        "tag": "div",
        "text": "Newsletter Subscribe",
        "top": 11583,
        "property": "border"
      },
      {
        "tag": "span",
        "text": "Subscribe",
        "top": 11602,
        "property": "text"
      }
    ]
  },
  {
    "id": "color-11",
    "hex": "#000000",
    "alpha": 1,
    "cssValue": "rgb(0, 0, 0)",
    "count": 1,
    "contexts": [
      {
        "tag": "svg",
        "text": "",
        "top": 2457,
        "property": "svg-fill"
      }
    ]
  }
]
```

### Extraction limits

- Font families are computed CSS declarations, not optical font identification.
- Colors are computed CSS converted by the browser to sRGB; image/video pixels and gradient stops are not sampled.
- Transparent colors are recorded with alpha but excluded from opaque palette role assignments.
- Only currently rendered DOM elements are sampled; closed shadow roots and iframe contents are excluded.

## Type, spacing, and shape language

- Spacing rhythm: Generous vertical spacing between major sections, utilizing large margins to create a breathable, minimal layout. Content within sections is more tightly grouped.
- Corner style: Distinctly rounded corners are a key motif, applied to feature cards, images, and buttons.
- Radius: Large border radii on image cards (e.g., the feature grid and split sections) and pill-shaped fully rounded buttons.
- Borders: Minimal use of borders; mostly relies on background color contrast or subtle borders in the footer for separation.
- Buttons: Pill-shaped, solid background (often muted grey/olive rgb(128, 128, 118) or semi-transparent), with light or dark text depending on contrast.
- Content width: Content is generally centered with wide max-widths, allowing photography to span large portions of the screen while keeping text readable.
- Density: Low density. The design prioritizes white space and large imagery over cramming information.
- Evidence: Observations based on the DOM/CSS data showing large imagery, rounded feature cards, solid pill buttons, and the rgb(255, 255, 255) canvas.

## Sections

Gallery section count: 10. Each entry corresponds to one gallery capture.

1. **Navbar — Cover Navbar** (Home)
   A small logo and three pill buttons over a muted backdrop keep navigation available without competing with the imagery below.
   Capture: 1440×138px; page bounds 0–138px of 10518px; source section ID: `e020ffd6-9737-4200-a51c-9544985a6d3a`; image: https://media.designdetails.io/library/dedc9eb6ffba54786e77a636d5a433f949008368b7d7beae2a252600bf8c9947/e020ffd6-9737-4200-a51c-9544985a6d3a.webp
   SECTION.md v3.2: `e020ffd6-9737-4200-a51c-9544985a6d3a` (deterministic evidence; editorial review pending)
2. **Hero — Full-bleed architectural photo hero** (Home)
   A large exterior photo with a short overlaid line shows the product's setting immediately and lets the image carry the message.
   Capture: 1440×862px; page bounds 138–1000px of 10518px; source section ID: `2bfff0e4-0efe-4fda-bad9-03e3133ba5af`; image: https://media.designdetails.io/library/bbbfa5ca65d87940aa9211e9bcb4b7efd6cf6da06711cbb9cc7c3a32e9e39558/2bfff0e4-0efe-4fda-bad9-03e3133ba5af.webp
   SECTION.md v3.2: `2bfff0e4-0efe-4fda-bad9-03e3133ba5af` (deterministic evidence; editorial review pending)
3. **Other — Centered two-tone positioning statement** (Home)
   Serif and bold sans weights split the claim into promise and speed, so the key point reads in one glance.
   Capture: 1440×399px; page bounds 1000–1399px of 10518px; source section ID: `c34d8ea9-7fda-41ec-afb9-4e997f038ee5`; image: https://media.designdetails.io/library/00a2bbd679c72bc12ec4f425462274a5acccf6ccf342bcf0096913904dafbf5d/c34d8ea9-7fda-41ec-afb9-4e997f038ee5.webp
   SECTION.md v3.2: `c34d8ea9-7fda-41ec-afb9-4e997f038ee5` (deterministic evidence; editorial review pending)
4. **Features — Room-switching interior photo with tabs** (Home)
   Kitchen, living room and bathroom tabs over one large image let visitors explore finishes without leaving the section.
   Capture: 1440×980px; page bounds 1190–2170px of 10518px; source section ID: `93e7b6a3-df61-4522-8127-9405ab37a3aa`; image: https://media.designdetails.io/library/208c2fc79e9273cf1ea669e2f96cb72305eba9b426426ba107dc7a10338c3f09/section-manual-93e7b6a3-df61-4522-8127-9405ab37a3aa-1797668893500.webp
   SECTION.md v3.2: `93e7b6a3-df61-4522-8127-9405ab37a3aa` (deterministic evidence; editorial review pending)
5. **Logo Cloud — Press logos in muted row** (Home)
   Grey single-line publication logos add credibility quietly, with generous white space keeping the row from feeling like advertising.
   Capture: 1440×517px; page bounds 2170–2687px of 10518px; source section ID: `e62c283e-f052-42c9-95b3-6224e7c37db0`; image: https://media.designdetails.io/library/a0383de65d9383b7fbd71c079b46247e9ce8e91fa927a6dce5befa1ff5dadd8b/e62c283e-f052-42c9-95b3-6224e7c37db0.webp
   SECTION.md v3.2: `e62c283e-f052-42c9-95b3-6224e7c37db0` (deterministic evidence; editorial review pending)
6. **Gallery — Side-by-side exterior finish photos** (Home)
   Two matched rounded images with small captions let visitors compare cladding options directly in a real landscape.
   Capture: 1440×1179px; page bounds 2687–3866px of 10518px; source section ID: `93263476-a44a-42ff-932b-576e673f4951`; image: https://media.designdetails.io/library/d432e54f11150fab101bb57878886a526367cdd65a455d9413a4deabcd71fab6/93263476-a44a-42ff-932b-576e673f4951.webp
   SECTION.md v3.2: `93263476-a44a-42ff-932b-576e673f4951` (deterministic evidence; editorial review pending)
7. **Features — Scrolling rows of feature cards** (Home)
   Rounded photo cards with short overlaid captions show glass, storage, steel and materials, moving horizontally to suggest more detail.
   Capture: 1440×1284px; page bounds 3866–5150px of 10518px; source section ID: `d0268130-1013-4439-99a0-00dc97d64305`; image: https://media.designdetails.io/library/8878cae63e9183132d267932b337801a1f8d69953f2156a8735a1a28526626e5/section-manual-d0268130-1013-4439-99a0-00dc97d64305-1797668894182.webp
   SECTION.md v3.2: `d0268130-1013-4439-99a0-00dc97d64305` (deterministic evidence; editorial review pending)
8. **Process — Seven-step list with image panel** (Home)
   A dark list highlights the current step while the paired image changes, making the path from call to move-in easy to follow.
   Capture: 1440×2501px; page bounds 6367–8868px of 10518px; source section ID: `514fd90c-0eff-4d61-b6c8-90b4974d50fb`; image: https://media.designdetails.io/library/70f4f770a5036d15be7e0bb46958bdeee015971ef6cc2eb4a529206e1bbe3c40/514fd90c-0eff-4d61-b6c8-90b4974d50fb.webp
   SECTION.md v3.2: `514fd90c-0eff-4d61-b6c8-90b4974d50fb` (deterministic evidence; editorial review pending)
9. **CTA — Full-width interior photo with contact button** (Home)
   A bright interior image with a short line and single button closes the page with an emotional pull toward getting in touch.
   Capture: 1440×970px; page bounds 8868–9838px of 10518px; source section ID: `7b18268b-1afb-482e-bf95-6eca60ecf160`; image: https://media.designdetails.io/library/9b93df8dfdc8ebfe2b88d73c1209a5d9d5e730bbfe4e3625481db69b5c9c5bf6/7b18268b-1afb-482e-bf95-6eca60ecf160.webp
   SECTION.md v3.2: `7b18268b-1afb-482e-bf95-6eca60ecf160` (deterministic evidence; editorial review pending)
10. **Footer — Dark footer with link columns** (Home)
   Grouped links, a newsletter field and a large logo on a dark background organize secondary navigation and legal details clearly.
   Capture: 1440×680px; page bounds 9838–10518px of 10518px; source section ID: `b826b542-748f-4878-a370-5ac85fa48540`; image: https://media.designdetails.io/library/3f84e797ba47c226594372b1abc110d4141f4e0ea9b6b4e1a331194df2072948/b826b542-748f-4878-a370-5ac85fa48540.webp
   SECTION.md v3.2: `b826b542-748f-4878-a370-5ac85fa48540` (deterministic evidence; editorial review pending)

## Capture and motion evidence

- Desktop screenshot: https://media.designdetails.io/library/59c868c2ec8d8d511de23382928ca29bc34d81397c25394863d35e30d39ebe91/desktop_full-b87492bf-2026-12-03T19-30-53-239Z.webp
- Mobile screenshot: https://media.designdetails.io/library/251c826b8369650cee81e5edc68dbb44ca71b67d86a6e44ba8cf64b2a31a3377/mobile_full-b87492bf-2026-12-03T19-31-22-443Z.webp
- Open Graph image: https://media.designdetails.io/library/4b02a5422874748add531de99c603f2706c91d6c74598e0710626ae73580c399/og_image-b87492bf-2026-12-03T19-31-01-844Z.webp
- Full-page video: https://media.designdetails.io/library/8ebcdb8ba06a91427cb0568e8ba2d5d7617ecce7aa14d89146f471575b5b8ff5/motion-1796333732914.mp4
- Video poster: https://media.designdetails.io/library/2b29a255c97a9d4d755456be984ad934445f17aa3074e8d9c5bcbad61bcc8a7a/motion-poster-1796333732914.webp
- Motion status: Recording attached. Consult the motion score and section motion records; do not infer exact easing from frames alone.

## Implementation contract

- Treat computed CSS values, screenshot dimensions, and section bounds as measured evidence.
- Treat typography roles, palette roles, style labels, quality scores, and prose analysis as model or curator judgments.
- Rebuild the page in the listed section order. Request SECTION.md v3.2 using the listed ID. Promoted IDs include editorial observation and judgment; raw gallery IDs still return deterministic geometry, site design facts, media treatment, and explicit evidence gaps.
- Do not invent exact responsive behavior, motion curves, or hidden interaction states when they were not captured.

## Reusable components

- Navigation Bar
- Hero With Background Imagery
- Feature Card
- Feature Collection
- Logo Strip
- Primary Button
- Footer
- Newsletter Form
- Sticky Process List

## Quality rubric

Overall: 56.4/100 (Competent)
Evidence coverage: 100%
Judge tier: Competent
Verdict: Cover's site is a polished, well-organized example of the premium editorial/DTC marketing template: a classic serif-display paired with a clean sans-serif, generous whitespace, consistent rounded-corner photography cards, and a muted neutral palette anchored by a dark footer. Layout rhythm is coherent and content (benefit copy, process steps) is sensibly paired with supporting imagery, including a functional sticky-scroll process section. However, nearly every component — the fade/slide-up scroll reveals, the sticky pinned list, the pill buttons, the logo strip, the rounded image grid — is a recognizable convention from this genre of site rather than something distinctive to Cover's modular steel-home product. Execution is competent to good within its chosen idiom, but the lack of a genuinely hard-to-substitute idea, a richer typographic system, or more adventurous color/motion choreography keeps this solidly in the competent-to-good range rather than strong or exceptional.

- Typography (15%): 66 — A deliberate two-voice system (FK Roman Standard serif for display statements, ABC Diatype sans for body/UI) is applied consistently across hero, section intros, cards and footer, with tight negative letter-spacing giving a controlled editorial feel. However the hierarchy is fairly shallow (mostly one display size ~40px and a couple of body/label sizes), weight contrast is created by bolding spans within the same serif/sans rather than true typographic range, and nothing in the system is distinctive enough to be unsubstitutable — it reads as a well-executed but standard premium real-estate/DTC template pairing.
- Color (10%): 58 — Restrained, tasteful palette: white canvas, near-black text, a muted olive-grey button color, and a near-black charcoal surface for footer/sticky panel, all reinforcing the architectural photography. It is cohesive and non-distracting, but it is also a very conventional minimal neutral palette (white/charcoal/greige) with only a single accent-adjacent muted button color and no real chromatic risk-taking or signature color moment.
- Layout (20%): 64 — The page follows a clear repeating rhythm: full-bleed hero, centered statement with image, logo strip, repeated statement+CTA+two-up image, three-card feature grid, sticky-left/scrolling-right process section, final CTA hero, structured footer grid. Generous whitespace and consistent rounded-corner card motif give it coherence across sections. However the pattern is essentially a standard long-scroll marketing site structure (stacked statement blocks + image grids + sticky list) seen across many DTC/real-estate sites, and spacing proportions are not pushed in any surprising way.
- Motion (20%): 56 — Motion is present and purposeful (parallax hero, scroll-triggered fade/slide-ins staged by section, sticky-scroll process list with active-state highlighting, nav state change), which is more than a single decorative flourish. But per axis rules, smoothness/easing/frame-rate cannot be credited without evidence, and the techniques themselves (fade-up-on-scroll, sticky list, hero parallax) are common patterns rather than a bespoke motion language; no evidence of orchestrated choreography between elements beyond simple staggered reveals.
- Originality (25%): 42 — Every component — rounded-corner image cards, pill buttons, serif/sans editorial pairing, logo strip, sticky-scroll process list, dark footer — is a well-worn pattern from the current crop of premium real-estate/DTC/architecture marketing sites. Nothing here is a hard-to-substitute idea specific to Cover's product (modular steel homes); the sticky process list and fade-reveals could belong to almost any high-end lifestyle brand site. There is no structural or conceptual device that couldn't be swapped onto a different company's site with new photos.
- Content (10%): 62 — Photography and copy are tightly integrated with layout: images double as both emotional hook (hero) and functional explanation (feature cards paired with one-line benefit statements, process imagery paired with step labels). The sticky process section usefully binds textual steps to corresponding visuals. This is competent, purposeful integration, though the copy is thin (short taglines rather than substantive content) and does not go beyond typical marketing-site density.

Coverage: 100% of the current weighted rubric. Compare overall scores only at similar evidence coverage.

Formula: weighted mean of scored axes — Typography 15%, Color 10%, Layout 20%, Motion 20%, Originality 25%, Content 10%. Inconclusive and not-assessed axes are excluded and coverage is shown explicitly.

## Verification checklist

- [x] Score evidence
- [x] Design tokens
- [x] Functional palette
- [ ] Normalized sections
- [x] Reusable components
- [x] Typography roles

## Curator notes

A full bleed dusk photo of a steel and glass home sets a calm, upscale mood, with a serif headline mixed into bold sans type for contrast. Paired room shots, toggled tabs for kitchen, living room and bathroom, and a dark numbered stage list turn a technical build process into an easy, trustworthy scan.

## Usage guidance

Use this record as design evidence. Combine it with other references and create an original implementation; do not reproduce the source website or its proprietary copy and assets.

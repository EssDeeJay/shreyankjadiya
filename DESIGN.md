# Design

## The idea

A store, taken apart like a piece of hardware. The home page opens on a 3D object with six layers: storefronts, mobile apps, search and product data, checkout, custom apps, and business systems. As you scroll, each layer opens and explains itself. The top layer is a display showing a real store from the projects below.

Everything else stays dark, quiet and spacious, so the object and the project recordings carry the colour.

## Colour

Tokens are CSS variables in `src/app/globals.css`. Dark is the default.

| Token | Dark | Light | Role |
| --- | --- | --- | --- |
| `bg` | `#0A0B0F` | `#ECEEF3` | Page |
| `raise` | `#14161D` | `#FFFFFF` | Project cards, code |
| `ink` | `#F4F5F8` | `#0E1118` | Text, main buttons |
| `soft` | `#A9AFBE` | `#4B5264` | Secondary text |
| `line` | white, 14% | ink, 15% | Rules and borders |
| `accent` | `#8FB4FF` | `#1B4FD8` | Links in articles, focus, hover |
| `glow-cool`, `glow-warm` | blue, copper | light blue, peach | Light behind the object and the contact section |

Blue and orange come from the 3D object. Each project card also has a glow taken from that store's own colours.

## Type

One family: Mona Sans, a variable font with weight and width axes. Headings are slightly wide (112%) at weight 620 with tight tracking. Body text is 18px. Nothing is smaller than 16px.

## The 3D scene

- `src/components/stack/scene.ts` builds the object, lights and camera with three.js. No models or textures are downloaded, apart from the screenshot on the display.
- `src/components/stack/stack-story.tsx` connects it to the page: which layer is open, and where the labels go.
- three.js loads after the page is ready. Until then `public/stack.webp` shows. Devices without a graphics card keep a still image, `public/stack-open.webp`, and never download three.js.
- It stops drawing when it's off screen, and lowers its resolution on slower graphics hardware.
- The layer names and text live in `src/data/profile.ts`, in the same order as the scene.

## Motion

- The object opens once on load, then follows the scroll and the pointer.
- The About statement lights up word by word. The work timeline draws itself. Project cards stack as you scroll.
- Recordings play while they're on screen and have a pause button.
- With reduced motion turned on, nothing moves by itself.

## Writing

First person, plain words, sentence case. Don't add results that can't be backed up.

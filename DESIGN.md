# Design

## The idea

An automated business, taken apart like a piece of hardware. The home page opens on a 3D object with six layers: AI agents, workflow automation, custom integrations, Salesforce and SAP, commerce, and control. As you scroll, each layer opens and explains itself. What people talk to is on top. What keeps it under control is at the bottom.

Everything else stays dark, quiet and spacious, so the object and the project diagrams carry the colour.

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

Blue and orange come from the 3D object. Each project card also has its own glow. Workflow canvases stay dark in both themes.

## Type

One family: Mona Sans, a variable font with weight and width axes. Headings are slightly wide (112%) at weight 620 with tight tracking. Body text is 18px. Nothing is smaller than 16px.

One word in the headline is marked like a highlighter, in the orange of the 3D object. Use it only there and on the share image.

## The 3D scene

- `src/components/stack/scene.ts` runs the scene: camera, lights and movement. `layers.ts` builds the six layers, `textures.ts` draws their screens, and `kit.ts` holds the shared shapes and finishes.
- `src/components/stack/stack-story.tsx` connects it to the page. One number, `progress`, goes from -1 (the whole object) to 5 (the last layer) as you scroll. Every position comes from it, so nothing jumps.
- Pieces that share a finish are merged into one mesh, which keeps each layer to a few draw calls.
- three.js loads after the page is ready. Until then `public/stack.webp` shows. Devices without a graphics card keep a still image, `public/stack-open.webp`, and never download three.js.
- It stops drawing when it's off screen, and draws fewer pixels while moving on slower graphics hardware. It's always sharp when it stops.
- The layer names and text live in `src/data/profile.ts`, in the same order as the scene.

## Small screens

Layer text is pinned in a see-through panel at the bottom of the screen, and the object is placed in the space above it. Text never travels across the object.

## Motion

- The object opens once on load, then follows the scroll and the pointer.
- Mouse-wheel scrolling is smoothed with Lenis. Touch screens keep their own scrolling.
- The About statement lights up word by word. The experience timeline draws itself. Project cards stack as you scroll.
- Data moves along the lines in the workflow diagrams.
- With reduced motion turned on, nothing moves by itself.

## Writing

First person, plain words, sentence case. Don't add results that can't be backed up.

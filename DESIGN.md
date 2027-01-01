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

## The six-layer object

- It looks 3D but it's six pictures, drawn once by `tools/layers`. Visitors never run any 3D, so it costs their device almost nothing.
- `src/components/stack/stack-story.tsx` prints the pictures and the text. `setup.ts` works out their size and position before the first paint.
- Scrolling drives the movement through the browser's own scroll animations, which run on the graphics card without a script. Older browsers use a small scroll listener.
- Nothing on the page moves while nobody is scrolling.
- The layer names and text live in `src/data/profile.ts`, in the same order as the pictures.

## Speed

The site should feel instant on an old laptop. Before adding an effect, check that it doesn't:

- keep running when nobody is touching the page
- use blur, large masks or live 3D
- take over the browser's own scrolling
- load a library for something CSS can do

## Small screens

Layer text is pinned in a see-through panel at the bottom of the screen, and the object is placed in the space above it. Text never travels across the object.

## Motion

- The object opens once on load, then follows the scroll.
- The experience timeline draws itself. Project cards stack as you scroll.
- Data moves along the lines in a workflow diagram a few times when it comes into view, then stops.
- With reduced motion turned on, nothing moves by itself.

## Writing

First person, plain words, sentence case. Don't add results that can't be backed up.

# Design

## The idea

A store, taken apart. The home page opens with an exploded diagram of an online store, drawn like the parts diagrams in the Greenworks Parts Finder. Each layer is something Shreyank builds. The numbers on the diagram match the parts list and the markers on every project, so 3 always means "Search and product data".

The diagram is the one loud element. Everything around it stays quiet: flat colour, ruled lines, no shadows, no gradients, no cards.

## Colour

Tokens are CSS variables in `src/app/globals.css`.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `field` | `#FFB91D` marigold | `#1F1E55` indigo | Opening band of every page |
| `paper` | `#FFFFFF` | `#100F2B` | Page background |
| `wash` | `#EEF0FB` | `#1A1940` | Alternate sections, code |
| `ink` | `#17163F` | `#F3F3FD` | Text |
| `soft` | `#4B4A72` | `#B9B9DC` | Secondary text |
| `line` | `#C9CCE6` | `#37366B` | Rules |
| `accent` | `#2B33C9` | `#FFC533` | Links |
| `flood` | `#2B33C9` | `#1F1E55` | Contact section |

The diagram has its own fixed palette (red, green, sky, white, indigo, ink, marigold), each with three flat shades for the top and two sides. It's in `src/components/store-diagram.tsx`.

## Type

One family: Anek Latin, a variable font with weight and width axes. Headings are wide and bold, body text is normal width at weight 430.

Sizes are `h1`, `h2`, `h3`, `lead`, `body` (19px) and `small` (16px). Nothing on the site is smaller than 16px.

## Shape and layout

- Content is left-aligned in an 80rem column. Reading text stops at 42rem.
- Rules separate items. Use a filled background only to separate whole sections.
- Buttons and markers are round, like the callouts on the diagram. Images have a 6px radius and an ink outline.

## Motion

- The hero diagram opens once on load. The footer diagram closes as it scrolls into view.
- Hovering or focusing a part lights it up in the diagram and in the list.
- Screen recordings play only when someone presses play.
- All motion is off when the visitor asks for reduced motion.

## Writing

First person, plain words, sentence case. Say what was built and why. Don't add numbers or results that can't be backed up.

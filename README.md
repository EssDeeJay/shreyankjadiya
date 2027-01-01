# shreyankjadiya.com

The personal website of [Shreyank Jadiya](https://www.shreyankjadiya.com), a Lead AI Full Stack Engineer in Toronto who automates any system and specializes in Shopify, React Native and Salesforce.

Built with Next.js (App Router), TypeScript and Tailwind CSS. Every page is static. Deployed on Vercel.

## Run it

You need Node.js 24 and pnpm 9.15.9.

```bash
nvm use
corepack enable
pnpm install
pnpm dev
```

The site opens at http://localhost:3000.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds the production site |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs ESLint |
| `pnpm typecheck` | Runs TypeScript |

## Change the content

| To change | Edit |
| --- | --- |
| Name, title, phone, email, social links | `src/lib/site.ts` |
| Headline, introduction, the six layers, jobs, education, skills, quick answers | `src/data/profile.ts` |
| Projects, workflow diagrams and experiments | `src/data/projects.ts` |
| Project screenshots | `public/projects` |
| The six layer pictures | `tools/layers`, which saves them for `public/layers` |
| Blog posts | `content/*.mdx` |

The pages, structured data, sitemap, `llms.txt` and markdown versions are all generated from these files. Change a fact once and it changes everywhere.

After editing the profile or projects, update `SITE.updated`. After editing a post, update its `updatedAt` date. These dates go into the sitemap and structured data, so only change them when the content really changes.

### Add a project

Add an entry to `PROJECTS` in `src/data/projects.ts`. Give it an `image` (a screenshot) or a `flow` (a workflow diagram made of nodes and links). A flow needs two positions per node: `wide` for large screens and `tall` for phones.

Add a `page` to give the project its own address at `/projects/[slug]`, with a share image, structured data and a markdown version. Only do this when there is enough first-hand detail to fill a page.

### Add a blog post

Create `content/my-post.mdx`. The file name becomes the address.

```yaml
---
title: "The full title"
seoTitle: "Up to 42 characters for search results"
publishedAt: "2027-01-15"
updatedAt: "2027-01-15"
summary: "One or two sentences, up to 155 characters."
topics: ["Shopify", "Prisma"]
---
```

## Search engines and AI

| Address | Purpose |
| --- | --- |
| `/sitemap.xml` | Every page, with real modification dates and images |
| `/robots.txt` | Allows all crawlers, and names the AI search, assistant and training agents |
| `/llms.txt` | Index of the site for language models |
| `/llms-full.txt` | The whole site in one text file |
| `/profile.md` | The profile as markdown |
| `/markdown/blog/*`, `/markdown/projects/*` | Each post and project page as markdown |
| `/feed.xml` | RSS feed with full articles |

Structured data lives in `src/lib/schema.ts`. Everything links to a single `Person` with the ID `https://www.shreyankjadiya.com/#person`.

The canonical address is `https://www.shreyankjadiya.com`. The version without `www` redirects to it, so keep `www` in `SITE.url`.

## Design

See [DESIGN.md](./DESIGN.md).

## Licence

[MIT](./LICENSE). The first version of this site was based on [Dillion Verma's portfolio template](https://github.com/dillionverma/portfolio). The typeface is [Mona Sans](https://github.com/github/mona-sans) by GitHub, under the SIL Open Font License.

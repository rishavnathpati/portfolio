# Rishav Nath Pati

My personal site. I'm a software engineer working mostly in Unity and C#, on real-time
interaction, voice, and embodied characters. The site holds write-ups of things I've built, my
work history, and a page for freelance work.

**Live:** [my-website-three-ashen-97.vercel.app](https://my-website-three-ashen-97.vercel.app)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/hero-dark.webp">
  <img src="docs/screenshots/hero-light.webp" alt="The home page in a desktop window and on a phone: my name, a short introduction, and the first of the illustrated project cards.">
</picture>

## What's on it

| Page | What it shows |
| --- | --- |
| `/` | Introduction, selected work as illustrated cards, experience, contact |
| `/projects` | Every project, grouped by kind |
| `/projects/<slug>` | A write-up: one engineering problem per page, with screenshots and a contents list |
| `/about` | Background, experience, education, skills |
| `/hire` | Freelance Unity work: services, how it works, questions |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/pages-dark.webp">
  <img src="docs/screenshots/pages-light.webp" alt="Two pages side by side: the projects index and the Convai Unity SDK write-up.">
</picture>

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, and MDX through
`next-mdx-remote`. Every page is static. Vercel deploys `main` on each push and builds a preview
for each pull request.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build, also type-checks
npm run lint
```

```text
src/
  app/                 routes, plus the sitemap, RSS feed and link-preview image
  components/          layout pieces and the MDX components
  content/projects/    one .mdx file per project
  lib/data/            page text: site, about, experience, skills, services
public/images/<slug>/  covers and screenshots for each project
docs/screenshots/      the images in this README
```

## Adding a project

Add a file to `src/content/projects/`. The file name is the URL: `my-tool.mdx` becomes
`/projects/my-tool`.

```mdx
---
title: 'My tool'
summary: 'One sentence. Shown in the project list and at the top of the page.'
year: 2026
group: 'Apps and tools'
kind: 'Web app'
status: 'Prototype'
stack: ['TypeScript', 'React']
url: 'https://example.com'
repo: 'https://github.com/me/my-tool'
featured: true
image: '/images/my-tool/cover.jpg'
imageAlt: 'What the cover shows.'
---

The write-up goes here, in Markdown.
```

`title`, `summary`, `year` and `group` are required. `group` is the heading the project is listed
under on `/projects`; the order of the groups is set in `src/app/projects/page.tsx`. `featured`
puts the project on the home page as an illustrated card, so a featured project needs a cover:
the build fails if it has none.

A project with a write-up gets its own page. One without (frontmatter only) is listed and its
title links to `url`, or to `repo` if there is no `url`.

## Covers

Save a black line drawing on white as `public/images/<slug>/cover.jpg` at 1536×1024 pixels.
The existing drawings use blue as an accent. The site blends the white away and inverts these
drawings in dark mode. For a screenshot, use a descriptive filename such as `engine-27.webp`.
The site reads its dimensions from the file and keeps the original colours in both themes.

A cover appears at the top of its page, on cards, beside the pointer in the project and post
lists, and in link previews. `imageAlt` is required whenever `image` is set.

## Images and components

Put images in `public/images/<slug>/` and use ordinary Markdown: `![Alt text](/images/my-tool/screen.jpg)`.
Screenshots can be any size. They are shown wider than the text.

Four components work in any post or project without an import:

```mdx
<Figure
  src="/images/my-tool/screen.jpg"
  alt="What the screenshot shows, for someone who cannot see it."
  caption="One line under the image that says what to look at."
/>

<Note type="warning">A short aside. `type` is info (the default), warning or success.</Note>

<Steps>
<Step>
### First step
</Step>
<Step>
### Second step
</Step>
</Steps>

<Shots>
![First phone screenshot](/images/my-game/one.png)
![Second phone screenshot](/images/my-game/two.png)
</Shots>
```

`<Figure>` is a screenshot with a caption. Its size is read from the file when the site builds, so
the file has to exist. `<Shots>` lays tall phone screenshots out in a row.

A write-up with three or more `##` headings gets a contents list beside it on wide screens.

## Writing a blog post

Add a file to `src/content/blog/` (create the folder if it is not there). The file name is the URL:
`my-post.mdx` becomes `/blog/my-post`. While there are no posts, the Blog link, the Writing section on the
home page, the RSS link and `/blog` itself are hidden; they come back with the first post.

```mdx
---
title: 'Post title'
date: '2026-12-10'
excerpt: 'One or two sentences. Shown in the post list, the RSS feed and link previews.'
image: '/images/my-post/cover.jpg'
imageAlt: 'What the cover shows.'
---

Markdown goes here. Code fences are syntax highlighted.
```

`title`, `date` and `excerpt` are required and the build fails without them. `image` is the cover
(see Covers); it is optional, but a post without one is listed on `/blog` with no picture. Reading time is
worked out from the text. Posts are listed newest first and appear in `/feed.xml` and the sitemap
without further steps.

For a devlog, add `series` with the project slug and `part` with a number starting at 1.
Link the posts in order from the project write-up. Each part links back to that page and to
the adjacent parts. Posts published on the same day appear in part order.

## Editing everything else

Page text lives in `src/lib/data/`:

| File | What it holds |
| --- | --- |
| `site.ts` | Name, role, focus, email, location, time zone, profile links |
| `about.ts` | Home page headline and the About paragraphs |
| `experience.ts` | Jobs and education. The first line of each job is its summary on the home page |
| `skills.ts` | Skills list on the About page |
| `services.ts` | Services, process steps and questions on the Hire page |

Colors, type sizes, the page grid and the motion are in `src/app/globals.css`; the fonts (Inter
Tight and IBM Plex Mono) are loaded in `src/app/layout.tsx`. Light and dark follow the visitor's
system setting until they pick one with the button in the header; the browser remembers that
choice. Visitors who ask their system for reduced motion get none.

## Site URL

Canonical URLs, the sitemap and the feed use `NEXT_PUBLIC_SITE_URL` when it is set, and otherwise
the Vercel production domain. Set it in the Vercel project settings after adding a custom domain.

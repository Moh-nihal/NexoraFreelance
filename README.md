# Nexora

A single-page marketing website for Nexora, a fictional digital agency. It is a design and front-end project: the clients, team, testimonials, figures and contact details are made up.

![Walkthrough of the Nexora website](docs/demo.gif)

## Features

- Hero with a typing headline, animated counters and a scene that follows the pointer
- Twelve service cards, a filterable portfolio, pricing plans, a testimonial slider and an FAQ
- Sections that fade in on scroll, and a menu that highlights the section in view
- Responsive layout with a mobile menu
- Animations switched off for visitors who prefer reduced motion
- Server-side rendering, with fallback pages for errors and missing routes

## Screenshots

![Hero section](docs/screenshots/hero.jpg)

| About                                        | Services                                           |
| -------------------------------------------- | -------------------------------------------------- |
| ![About section](docs/screenshots/about.jpg) | ![Services section](docs/screenshots/services.jpg) |

| Portfolio                                            | Pricing                                          |
| ---------------------------------------------------- | ------------------------------------------------ |
| ![Portfolio section](docs/screenshots/portfolio.jpg) | ![Pricing section](docs/screenshots/pricing.jpg) |

| Contact                                          | Mobile                                                                                                                                                    |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![Contact section](docs/screenshots/contact.jpg) | <img src="docs/screenshots/mobile-home.jpg" alt="Hero on a phone" width="200"> <img src="docs/screenshots/mobile-menu.jpg" alt="Mobile menu" width="200"> |

## Built with

React 19, TypeScript, TanStack Start and Router, Tailwind CSS 4, Vite 8 and Lucide icons.

## Run locally

You need Node.js 22 or newer.

```sh
git clone git@github.com:Moh-nihal/NexoraFreelance.git
cd NexoraFreelance
npm install
npm run dev
```

Vite prints the local address when it starts.

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the development server         |
| `npm run build`     | Build for Netlify                    |
| `npm run typecheck` | Check types                          |
| `npm run lint`      | Check code style and common mistakes |
| `npm run format`    | Format the code with Prettier        |

## Project structure

```
docs/                  README images
public/                Favicon and robots.txt
src/
  assets/              Images
  components/site/     One file per page section
    primitives.tsx     Shared pieces: reveal on scroll, counter, magnetic hover, headings
  lib/                 Class name helper and error handling
  routes/              Page shell and home page
  server.ts, start.ts  Server entry and error fallback
  styles.css           Design tokens, animations and utilities
```

Each section keeps its own content in a list at the top of its file. For example, edit the plans in `src/components/site/pricing.tsx`. `src/routeTree.gen.ts` is generated, so do not edit it by hand.

## Deploy

The project is set up for Netlify: connect the repository and `netlify.toml` supplies the build settings. To use another host, change the `nitro` preset in `vite.config.ts`.

## Limits

The contact and newsletter forms are front-end only. They do not send or store anything until you connect them to a backend or form service.

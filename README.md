# AI Frontend Engineering Capstone

## Overview

This capstone project is a responsive web application built with Next.js, TypeScript, and Tailwind CSS. It demonstrates modern frontend engineering practices, including component-based development, responsive design, Git version control, and AI-assisted workflows for planning, coding, and documentation.

## Tech Stack

- React
- Next.js
- TypeScript
- Tailwind CSS
- Node.js
- HTML
- [RAWG Video Games Database API](https://rawg.io/apidocs)

## Goals

- Build projects using AI-assisted development
- Learn Git workflows
- Practice modern frontend engineering

## Features

- **Home** — hero section, a "Popular Games" rail, and browsable genres, all pulled live from RAWG
- **Discover** (`/discover`) — search, genre filters, sorting, and pagination, kept in sync with the URL so results are shareable/bookmarkable
- **Game details** (`/games/[id]`) — full game info: description, platforms, developers, publishers, ESRB rating, website
- **Favorites** (`/favorites`) — save games for later; stored in the browser's `localStorage`, no account needed

## Installation

1. Get a free API key from [rawg.io/apidocs](https://rawg.io/apidocs).
2. Copy `.env.local.example` to `.env.local` and paste your key in:

   ```bash
   cp .env.local.example .env.local
   ```

3. Install dependencies and run the dev server:

   ```bash
   npm install
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Testing

```bash
npm run test
```

## Author

Basim Zahid
# Aethon.AI

A high-performance, visually immersive dashboard and landing page built with a cutting-edge cyberpunk aesthetic. Designed as a conceptual interface for a decentralized neural computing platform.

## Features

- **Split-Screen HUD Architecture**: A completely custom dashboard layout featuring a fixed, sticky sidebar and an independent scrolling main content area.
- **GSAP Animations**: Fluid entry animations, scroll-triggered section reveals, and staggered grid loading.
- **Cyber-Panel Aesthetics**: Highly styled sharp-edged panels with glowing cyan accents (`#00F0FF`), animated SVG scanlines, and CRT-like background grids.
- **Vibrant Background Media**: High-definition looping video assets fully integrated as hero backgrounds and data feeds.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (with custom variables & layers)
- **Animations**: GSAP & `@gsap/react`
- **Icons**: Lucide React

## Quick Start
Follow these steps to set up the project locally.

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine (v18 or higher recommended).

### 2. Installation
Clone the repository and install the dependencies:
```bash
npm install
```
*(Note: If you run into peer dependency issues stemming from React 19 and older packages, use `npm install --legacy-peer-deps`)*

### 3. Development Server
Run the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

## Modifying the Theme

- **Colors & Fonts**: Core brand colors (`background`, `panel`, `cream`, `neon`) are defined in `tailwind.config.js`. 
- **Custom Utilities**: Cyber aesthetics like `.cyber-panel`, `.scanline`, and `.grid-bg` are defined in `src/index.css`.
- **Text & Media**: Copy, videos, and scores are managed directly within `src/App.tsx`.

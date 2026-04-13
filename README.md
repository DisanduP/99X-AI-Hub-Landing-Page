# 99X AI Hub Landing Page

A modern, responsive landing page for **99X AI Hub** - The Control Plane for AI Agents.

## Overview

99X AI Hub is a comprehensive platform that provides full visibility and control for AI agents in production environments. This landing page showcases the platform's capabilities for observing, debugging, and governing AI agents, offering detailed insights into performance, cost, and behavior.

The landing page is built as a single-page application with smooth animations, dark mode support, and a mobile-first responsive design.

## Features Highlighted

- **Agent Observability**: Real-time monitoring of all agent activities with comprehensive logging and tracing capabilities.
- **Metrics & Performance**: Track performance metrics, success rates, latency, and accuracy across all your agents.
- **Cost & Token Usage**: Monitor LLM API costs and token consumption with detailed breakdowns by agent and team.
- **Agent Registry & Lifecycle**: Centralized registry to manage agent deployments, versions, and lifecycle stages.
- **Team & Access Control**: Role-based access controls and team management for secure agent governance.
- **Debug & Troubleshoot**: Powerful debugging tools to identify and resolve issues quickly with detailed insights.

## Tech Stack

- **Build Tool**: Vite
- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (built on Radix UI primitives)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Additional Libraries**: Emotion, React Router (if needed), and various utility libraries

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- pnpm package manager (recommended)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/BinaryVortex/99X-AI-Hub-Landing-Page.git
   cd 99X-AI-Hub-Landing-Page
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

   The landing page will be available at `http://localhost:5173`.

### Build for Production

```bash
pnpm build
```

The optimized production build will be generated in the `dist/` directory.

## Deployment

This is a static site that can be deployed to any modern static hosting service:

- **Vercel**: Connect your GitHub repo and deploy automatically
- **Netlify**: Drag & drop the `dist` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions for automated deployment

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── App.tsx          # Main landing page component
│   │   └── components/      # Reusable UI components
│   ├── main.tsx             # Application entry point
│   └── styles/
│       └── index.css        # Global styles and Tailwind imports
├── public/                  # Static assets
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.mjs
```

## Attributions

This project uses third-party resources:

- UI components from [shadcn/ui](https://ui.shadcn.com/) (MIT License)
- Stock photos from [Unsplash](https://unsplash.com) (Unsplash License)

For full details, see [ATTRIBUTIONS.md](ATTRIBUTIONS.md).

## Screenshots

![Landing Page Screenshot](Screenshot%202026-01-23%20at%2001.04.09.png)

## Contributing

This is a landing page project. For contributions:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is proprietary. See the repository owner for licensing inquiries.
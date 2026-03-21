# Timi Tech Hub Portfolio

A modern, responsive portfolio website built with Next.js 16, TypeScript, Tailwind CSS, and shadcn/ui components.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **CMS**: Sanity (integrated)
- **Data Fetching**: React Query (@tanstack/react-query)
- **Hosting**: Vercel (configured)

## Features

- 🚀 Modern Next.js 16 with App Router
- 🎨 Beautiful, responsive design with Tailwind CSS
- 🧩 Reusable shadcn/ui components
- 📱 Fully responsive across all devices
- 🌙 Dark mode support
- ⚡ Optimized performance with React Query
- 📊 Sanity CMS integration for content management
- 🚀 Vercel deployment ready

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/timi-tech-hub/portfolio-site.git
cd portfolio-site
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linting

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main page component
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   └── [section-components]/
├── lib/                  # Utilities and API calls
│   ├── sanity.ts         # Sanity client configuration
│   └── query.ts          # Data fetching functions
├── hooks/                # Custom hooks
└── assets/               # Static assets
```

## Deployment

### Vercel

This project is configured for Vercel deployment:

1. Push to your GitHub repository
2. Connect your repository to Vercel
3. Environment variables will be automatically detected
4. Your site will be deployed automatically on push

### Environment Variables

Required environment variables for deployment:

- `NEXT_PUBLIC_SANITY_PROJECT_ID` - Your Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` - Your Sanity dataset name (usually 'production')

## Customization

### Sanity CMS

To customize content:
1. Set up a Sanity project
2. Define your schema in Sanity Studio
3. Update the query functions in `src/lib/query.ts` to match your schema

### Styling

- Global styles are in `src/app/globals.css`
- Component styles use Tailwind CSS classes
- Theme configuration is handled by shadcn/ui's theme provider

### Components

Components are built using shadcn/ui for consistency and accessibility. To add new components:

1. Use the shadcn CLI: `npx shadcn@latest add [component-name]`
2. Customize the component as needed
3. Import and use in your pages

## License

This project is open source and available under the [MIT License](LICENSE).
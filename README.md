# Ganesh Pilli - Portfolio Website

A modern portfolio website built with Next.js 14, TypeScript, TailwindCSS, and shadcn/ui. Features a personal profile, projects showcase, contact form, and an AI-powered chatbot.

## Features

- **Modern Design**: Clean, responsive layout with TailwindCSS and shadcn/ui components
- **Personal Profile**: Professional summary with social media links
- **Projects Showcase**: Display of portfolio projects with technology tags
- **Contact Form**: Interactive contact page with form validation
- **AI Chatbot**: OpenAI-powered chatbot that answers questions about Ganesh Pilli
- **Responsive**: Mobile-first design that works on all devices

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **AI**: OpenAI GPT-4o-mini
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun
- OpenAI API key (for chatbot functionality)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ganeshpilli-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory and add your OpenAI API key:
```bash
OPENAI_API_KEY=your_openai_api_key_here
```

4. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Chatbot Setup

The chatbot uses OpenAI's GPT-4o-mini model to answer questions about Ganesh Pilli. To enable the chatbot:

1. Get an OpenAI API key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Add it to your `.env.local` file as `OPENAI_API_KEY=your_key_here`
3. The chatbot will appear as a floating button in the bottom-right corner of the home page

The chatbot is configured to only answer questions about Ganesh Pilli's:
- Skills and technologies
- Projects and experience
- Background and interests
- Contact information

## Customization

- **Profile Information**: Update `src/data/knowledge-base.json` to modify the chatbot's knowledge base
- **Styling**: Modify TailwindCSS classes in components
- **Content**: Update the home page content in `src/app/page.tsx`
- **Projects**: Add/remove projects in `src/app/projects/page.tsx`

## Deployment

### Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your `OPENAI_API_KEY` environment variable in Vercel's dashboard
4. Deploy!

### Other Platforms

This app can also be deployed on:
- Netlify
- Railway
- Render
- AWS Amplify

Make sure to set the `OPENAI_API_KEY` environment variable on your chosen platform.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [TailwindCSS Documentation](https://tailwindcss.com/docs) - utility-first CSS framework
- [shadcn/ui Documentation](https://ui.shadcn.com/) - beautiful UI components
- [OpenAI API Documentation](https://platform.openai.com/docs) - AI integration

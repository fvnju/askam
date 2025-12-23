# Askam - AI-Powered Search Engine

An intelligent search engine that combines web search results with AI-generated summaries powered by Google Gemini.

![Askam Preview](./docs/preview.png)

## Features

- **AI-Powered Summaries**: Get instant, intelligent summaries of search results
- **Real-time Streaming**: Watch AI responses generate in real-time
- **Customizable Settings**: Control theme, search region, and AI verbosity
- **Source Citations**: Every AI response includes linked sources
- **Search History**: Local search history with quick access
- **Keyboard Shortcuts**: Fast navigation with keyboard support
- **Responsive Design**: Beautiful UI that works on all devices

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: Shadcn/UI + Radix Primitives
- **AI**: Google Gemini (`@google/genai`)
- **Search API**: Serper API
- **Icons**: Hugeicons

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- A [Google AI Studio](https://aistudio.google.com/) API key
- A [Serper](https://serper.dev/) API key

### Setup Instructions

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/askam.git
   cd askam
   ```

2. **Remove existing git history (optional - for your own project)**

   ```bash
   rm -rf .git
   git init
   git add .
   git commit -m "Initial commit"
   ```

3. **Install dependencies**

   ```bash
   pnpm install
   # or
   npm install
   ```

4. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   GEMINI_API_KEY=your_google_gemini_api_key
   SERPER_KEY=your_serper_api_key
   ```

5. **Run the development server**

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
askam/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── ai/           # AI summarization endpoint
│   │   └── search/       # Search API endpoint
│   ├── about/            # About page
│   ├── privacy/          # Privacy policy
│   ├── results/          # Search results page
│   ├── settings/         # User settings
│   └── terms/            # Terms of service
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   └── providers.tsx     # App providers
├── lib/                   # Utilities and hooks
│   ├── ai/               # AI context building
│   ├── hooks/            # Custom React hooks
│   ├── types/            # TypeScript types
│   └── settings-context.tsx  # Settings state management
└── public/               # Static assets
```

## Environment Variables

| Variable         | Description                            | Required |
| ---------------- | -------------------------------------- | -------- |
| `GEMINI_API_KEY` | Google Gemini API key for AI summaries | Yes      |
| `SERPER_KEY`     | Serper API key for web search          | Yes      |

## Settings

The app includes configurable settings stored in localStorage:

- **Theme**: Light, Dark, or System
- **Search Region**: 12 regions available
- **AI Summaries**: Enable/disable AI-generated summaries
- **Verbosity**: Concise (50-100 words), Balanced (150-250), or Detailed (300-500)

## Keyboard Shortcuts

| Shortcut | Action             |
| -------- | ------------------ |
| `/`      | Focus search input |
| `Esc`    | Clear focus        |

## Scripts

```bash
pnpm dev      # Start development server
pnpm build    # Build for production
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

---

Built with ❤️ using Next.js and Google Gemini

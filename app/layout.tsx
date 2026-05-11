import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Cost Breakdown — Track AI Costs Per Conversation',
  description: 'Monitor OpenAI and Anthropic API usage per conversation thread. Real-time cost attribution by customer, date range, and model type.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c183709f-9f6a-47e1-880d-b787e4a8ff8e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

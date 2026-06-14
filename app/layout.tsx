import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Supplement Interaction Safety Checker',
  description: 'Check supplement combinations for dangerous interactions. Validate your supplement stack and get real-time safety warnings.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="173f52f4-56a3-4a6a-b57f-f1e4256ff3b3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

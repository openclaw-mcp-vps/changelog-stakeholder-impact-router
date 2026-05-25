import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Changelog Stakeholder Impact Router',
  description: 'Route changelog updates to affected stakeholders automatically. AI-powered notifications for engineering managers, product teams, and DevOps leads.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="881b19e9-2ef9-4f07-84f0-f8948ab7e933"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}

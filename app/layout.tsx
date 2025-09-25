import type { Metadata } from 'next'
import './globals.css'
import localFont from 'next/font/local'

export const metadata: Metadata = {
  title: 'v0 App',
  description: 'Created with v0',
  generator: 'v0.dev',
}

const codeSaver = localFont({
  src: './codeSaver.otf',
  weight: '800',
  style: 'italic',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${codeSaver.className} tracking-wider`}>{children}</body>
    </html>
  )
}

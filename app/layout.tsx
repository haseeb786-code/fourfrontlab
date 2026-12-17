import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import WhatsAppButton from '@/components/WhatsAppButton'
import { OrganizationJsonLd, WebSiteJsonLd, SiteNavigationJsonLd } from '@/components/JsonLd'
import { ThemeProvider } from '@/components/ThemeProvider'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal'],
  variable: '--font-serif',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fourfrontlab.tech'

const previewTitle = 'Four Front Lab | Websites and Custom Software'
const previewDescription = 'Work directly with our four-person team to launch a website, build an online store or simplify everyday tasks. Explore our projects and starting prices.'
const previewImage = {
  url: '/four-front-lab-workstation.jpg',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'Four Front Lab — Websites and software that help your business grow. A 3D workstation with lime-green lighting.',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  title: {
    default: previewTitle,
    template: '%s | Four Front Lab',
  },
  description: previewDescription,
  keywords: [
    'web development agency Pakistan',
    'Next.js agency Islamabad',
    'AI automation agency for startups',
    'custom Next.js agency Pakistan',
    'Next.js 16 development',
    'custom software engineering Islamabad',
    'business automation Pakistan',
    'full-stack web development Pakistan',
  ],
  authors: [{ name: 'Four Front Lab', url: siteUrl }],
  creator: 'Four Front Lab',
  publisher: 'Four Front Lab',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: previewTitle,
    description: previewDescription,
    url: siteUrl,
    siteName: 'Four Front Lab',
    locale: 'en_US',
    type: 'website',
    images: [previewImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: previewTitle,
    description: previewDescription,
    creator: '@FourFrontLab',
    images: [previewImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable} ${cormorant.variable}`}
    >
      <head>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <SiteNavigationJsonLd />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Overview" />
        {/* Anti-flash: apply saved theme before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function(){
  try {
    var t = localStorage.getItem('ffl-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (t === 'dark' || (!t && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch(e) {}
})();
            `.trim(),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[var(--dm-bg)] text-[var(--dm-text)] font-sans antialiased min-h-screen flex flex-col"
      >
        <ThemeProvider>
          {/* Floating WhatsApp Hotline */}
          <WhatsAppButton />
          <div className="flex-1 flex flex-col">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

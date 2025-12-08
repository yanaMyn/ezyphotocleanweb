import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/shared/ThemeProvider'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { siteConfig } from '@/data/siteConfig'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: `${siteConfig.name} - Free Photo Cleaner App for iPhone & iOS | Easy Photo Clean`,
  description: `${siteConfig.name} is the best free photo cleaner app for iPhone & iPad. Easy photo clean solution with AI-powered album organizer. Remove duplicate photos, blurry images with our photo cleaner iOS app. Best photo organizer and photo removal tool for iPhone. Free iPhone cleaner app.`,
  keywords: [
    // Primary keywords - PRIORITY
    'photo cleaner',
    'photo cleaner app',
    'photo cleaner apps',
    'photo cleaner ios',
    'photo cleaner iphone',
    'photo clean',
    'easy photo clean',
    'photo removal ios',
    'photo organizer',
    'album organizer',
    'free iphone cleaner',

    // Secondary keywords
    'delete duplicate photos',
    'duplicate photo finder',
    'duplicate photo remover',

    // Feature keywords
    'photo management app',
    'organize photos',
    'clean photo library',
    'free up storage space',
    'storage cleaner',
    'photo storage manager',

    // AI & Detection
    'AI photo app',
    'AI photo cleaner',
    'blurry photo detection',
    'similar photo finder',
    'duplicate image finder',
    'smart photo organizer',

    // Platform specific
    'iPhone photo cleaner',
    'iPad photo app',
    'iOS photo organizer',
    'photo cleaner for iPhone',
    'iPhone cleaner app',
    'iOS cleaner',

    // Use cases
    'remove duplicate photos',
    'delete blurry photos',
    'clean up photos',
    'photo library cleanup',
    'optimize photo storage',
    'photo gallery cleaner',
    'free photo cleaner',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  category: 'Photography',
  openGraph: {
    title: `${siteConfig.name} - Free Photo Cleaner App for iPhone & iOS | Easy Photo Clean`,
    description:
      'Best free photo cleaner iOS app. Easy photo clean with AI-powered album organizer. Photo cleaner for iPhone with photo removal tools. Free iPhone cleaner app for photo organization. 100% private & secure.',
    type: 'website',
    locale: 'en_US',
    siteName: siteConfig.name,
    images: [
      {
        url: '/images/screenshots/launch.PNG',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Photo Cleaner App`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} - Free Photo Cleaner App iOS | Easy Photo Clean`,
    description:
      'Best free photo cleaner iOS app. Easy photo clean solution. Photo organizer & album organizer for iPhone. Photo removal tool. Free iPhone cleaner.',
    images: ['/images/screenshots/launch.PNG'],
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
  alternates: {
    canonical: 'https://ezyphotoclean.com',
  },
  icons: {
    icon: [
      { url: '/app-icon.png', sizes: '256x256', type: 'image/png' },
      { url: '/app-icon.png', sizes: '192x192', type: 'image/png' },
      { url: '/app-icon.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/app-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/app-icon.png',
  },
  verification: {
    // Add your verification codes here when you have them
    google:
      'google-site-verification=pkz5Y-Uhq_9afXv7SBdE7K4tjAzNfFsaBobc2B-sraQ',
    // yandex: "your-yandex-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute='class'
          defaultTheme='light'
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className='min-h-screen pt-16'>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}

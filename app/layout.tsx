import './global.css'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { baseUrl } from './sitemap'
import { MainLayout } from './components/main-layout'
import { AnalyticsLoader } from './components/analytics-loader'
import { themeScript } from './theme-script'

const ogImageTitle = 'A arte da palavra escrita, falada e cantada.'
const ogImageUrl = `${baseUrl}/og?title=${encodeURIComponent(ogImageTitle)}`
const ogImageAlt =
  'Natália Granato — A arte da palavra escrita, falada e cantada'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Natália Granato',
    template: '%s | Natália Granato',
  },
  description: 'A arte da palavra escrita, falada e cantada por @nataliagranato',
  openGraph: {
    title: 'Natália Granato',
    description: 'A arte da palavra escrita, falada e cantada por @nataliagranato',
    url: baseUrl,
    siteName: 'Natália Granato',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: ogImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Natália Granato',
    description: 'A arte da palavra escrita, falada e cantada por @nataliagranato',
    images: [
      {
        url: ogImageUrl,
        alt: ogImageAlt,
      },
    ],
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

const cx = (...classes) => classes.filter(Boolean).join(' ')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cx(
        'text-black bg-white',
        GeistSans.variable,
        GeistMono.variable
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-LK7X5L0B4C');",
          }}
        />
      </head>
      <body className="antialiased max-w-xl mx-4 mt-8 lg:mx-auto">
        <MainLayout>{children}</MainLayout>
        <AnalyticsLoader />
      </body>
    </html>
  )
}

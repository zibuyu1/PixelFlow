import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PixelFlow - Free Professional Photo Editor | Real-time Art Filters & AI Creative Tools',
  description: 'PixelFlow offers free professional photo editing tools with 30+ art filters, real-time preview, AI creative effects, and multiple export formats, no registration required.',
  keywords: 'photo editor,free photo editing,art filters,AI creative tools,real-time preview,image processing',
  authors: [
    {
      name: 'PixelFlow Team',
      url: 'https://www.pixelflow.com'
    }
  ],
  creator: 'PixelFlow Team',
  publisher: 'PixelFlow Team',
  alternates: {
    canonical: 'https://www.pixelflow.com'
  },
  openGraph: {
    type: 'website',
    url: 'https://www.pixelflow.com',
    title: 'PixelFlow - Free Professional Photo Editor',
    description: 'PixelFlow offers free professional photo editing tools with 30+ art filters, real-time preview, AI creative effects, and multiple export formats',
    siteName: 'PixelFlow',
    images: [
      {
        url: 'https://www.pixelflow.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PixelFlow - Free Professional Photo Editor'
      }
    ]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1
    }
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PixelFlow - Free Professional Photo Editor',
    description: 'PixelFlow offers free professional photo editing tools with 30+ art filters, real-time preview, AI creative effects, and multiple export formats',
    images: ['https://www.pixelflow.com/og-image.jpg']
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <head>
        {/* Structured Data - Website Information */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'PixelFlow',
              url: 'https://www.pixelflow.com',
              description: 'PixelFlow offers free professional photo editing tools with 30+ art filters, real-time preview, AI creative effects, and multiple export formats',
              publisher: {
                '@type': 'Organization',
                name: 'PixelFlow Team',
                url: 'https://www.pixelflow.com'
              },
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://www.pixelflow.com/search?q={search_term_string}',
                'query-input': 'required name=search_term_string'
              }
            })
          }}
        />
        
        {/* Structured Data - Product Information */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'PixelFlow',
              applicationCategory: 'PhotoEditor',
              operatingSystem: 'All',
              url: 'https://www.pixelflow.com',
              description: 'PixelFlow offers free professional photo editing tools with 30+ art filters, real-time preview, AI creative effects, and multiple export formats',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock'
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '1000'
              }
            })
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}

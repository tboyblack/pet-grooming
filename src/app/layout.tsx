import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { siteConfig } from './data/site';
import './globals.css';
import { SpeedInsights } from "@vercel/speed-insights/next"


const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Mobile & In-Home Dog Grooming in Boca Raton, FL`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'mobile pet grooming Boca Raton',
    'mobile dog grooming Boca Raton',
    'in-home dog groomer Boca Raton',
    'cage-free dog grooming Palm Beach County',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${siteConfig.name} | Mobile Dog Grooming in Boca Raton`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    // Drop a 1200x630 image in /public/og-image.jpg and uncomment:
    // images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Boca Pet Grooming mobile dog grooming in Boca Raton' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Mobile Grooming in Boca Raton`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': `${siteConfig.url}/#business`,
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: siteConfig.phoneSchema,
      email: siteConfig.email,
      priceRange: siteConfig.priceRange,
      openingHours: siteConfig.hours,
      areaServed: siteConfig.serviceArea.map((area) => ({
        '@type': 'Place',
        name: `${area}, FL`,
      })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Mobile Pet Grooming Services',
        itemListElement: siteConfig.services.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.name,
            description: service.description,
          },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: siteConfig.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-stone-50 text-stone-900 antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SpeedInsights />
        {children}
      </body>
    </html>
  );
}
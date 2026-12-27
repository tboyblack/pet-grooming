import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { siteConfig } from './data/site';
import './globals.css';
import { SpeedInsights } from "@vercel/speed-insights/next"


const inter = Inter({ subsets: ['latin'] });
const homePageTitle = `Mobile Dog Grooming in Boca Raton, FL | ${siteConfig.name}`;
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  title: {
    default: homePageTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: homePageTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/hero-dog-boca.webp',
        width: 1820,
        height: 1365,
        alt: 'Freshly groomed dog receiving mobile dog grooming in Boca Raton',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: homePageTitle,
    description: siteConfig.description,
    images: ['/images/hero-dog-boca.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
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
      openingHours: siteConfig.hours.schema,
      image: `${siteConfig.url}/images/hero-dog-boca.webp`,
      description: siteConfig.description,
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
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: {
        '@id': `${siteConfig.url}/#business`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/#webpage`,
      url: siteConfig.url,
      name: homePageTitle,
      description: siteConfig.description,
      isPartOf: {
        '@id': `${siteConfig.url}/#website`,
      },
      about: {
        '@id': `${siteConfig.url}/#business`,
      },
      inLanguage: 'en-US',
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

const jsonLdScript = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-stone-50 text-stone-900 antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript }}
        />
        <SpeedInsights />
        {children}
      </body>
    </html>
  );
}
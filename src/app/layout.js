import { Play, Josefin_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/data/siteData';
import './globals.css';

const playFont = Play({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-play',
  display: 'swap',
});

const josefinFont = Josefin_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-josefin',
  display: 'swap',
});

export const metadata = {
  metadataBase: siteConfig.url ? new URL(siteConfig.url) : undefined,
  title: {
    default: `${siteConfig.name} | UAE Videographer & Video Production`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    ...(siteConfig.url ? { url: siteConfig.url } : {}),
    siteName: siteConfig.name,
    title: `${siteConfig.name} | UAE Videographer & Video Production`,
    description: siteConfig.description,
    images: [
      {
        url: '/img/hero/hero-1.jpg',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Videography`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | UAE Videographer & Video Production`,
    description: siteConfig.description,
    images: ['/img/hero/hero-1.jpg'],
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
};

export default function RootLayout({ children }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'VideoProductionCompany',
    name: siteConfig.legalName,
    ...(siteConfig.url
      ? {
          url: siteConfig.url,
          logo: `${siteConfig.url}/img/fmedia-main-logo.png`,
          image: `${siteConfig.url}/img/hero/hero-1.jpg`,
        }
      : {}),
    description: siteConfig.description,
    areaServed: 'United Arab Emirates',
  };

  return (
    <html lang="en" className={`${playFont.variable} ${josefinFont.variable}`}>
      <head>
        <link rel="stylesheet" href="/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/font-awesome.min.css" />
        <link rel="stylesheet" href="/css/elegant-icons.css" />
        <link rel="stylesheet" href="/css/style.css" />
      </head>
      <body>
        <JsonLd data={organizationSchema} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

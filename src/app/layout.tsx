import type { Metadata } from 'next';
import './globals.css';
import { Bricolage_Grotesque, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import ClientEffects from '@/components/ClientEffects';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'optional',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'optional',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://spicyfalcon619.github.io'),
  title: 'Ahmad Maruf Hossain (SpicyFalcon619) | Portfolio',
  applicationName: 'Ahmad Maruf Hossain',
  authors: [{ name: 'Ahmad Maruf Hossain', url: 'https://spicyfalcon619.github.io/' }],
  creator: 'Ahmad Maruf Hossain (SpicyFalcon619)',
  description: 'CSE undergrad at UIU and lab Undergraduate Assistant. Blockchain competition finalist; research interests in human-centred AI, HCI and NLP.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Ahmad Maruf Hossain (SpicyFalcon619)',
    description: 'CSE undergrad at UIU. Nestly, interactive Field Guides, Drawer 378, and a path into ML and AI.',
    url: 'https://spicyfalcon619.github.io',
    siteName: 'Ahmad Maruf Hossain (SpicyFalcon619)',
    locale: 'en_US',
    images: [{ url: '/assets/preview.png', width: 1200, height: 630, alt: 'Portfolio of Ahmad Maruf Hossain' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', creator: '@SpicyFalcon619', images: ['/assets/preview.png'] },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

// Tells search engines who this page is about, and that the names "Ahmad Maruf Hossain", "SpicyFalcon" and
// "SpicyFalcon619" are one person with these accounts. Only facts that are already shown on the page.
const SITE = 'https://spicyfalcon619.github.io/';
const NAMES = ['SpicyFalcon619', 'SpicyFalcon'];
const IDENTITY = [
  'https://github.com/SpicyFalcon619',
  'https://www.linkedin.com/in/ahmad-maruf-hossain/',
  'https://orcid.org/0009-0007-2157-108X',
  'https://scholar.google.com/citations?user=q3q8rqAAAAAJ',
  'https://spicyfalcon-os.vercel.app/',
];
const GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE}#website`, url: SITE, name: 'Ahmad Maruf Hossain', alternateName: NAMES, inLanguage: 'en' },
    {
      '@type': 'ProfilePage', '@id': `${SITE}#profile`, url: SITE, name: 'Ahmad Maruf Hossain (SpicyFalcon619) | Portfolio',
      isPartOf: { '@id': `${SITE}#website` }, mainEntity: { '@id': `${SITE}#person` },
    },
    {
      '@type': 'Person', '@id': `${SITE}#person`, name: 'Ahmad Maruf Hossain', alternateName: NAMES, url: SITE,
      image: `${SITE}assets/avatar-web.jpg`, affiliation: { '@type': 'CollegeOrUniversity', name: 'United International University' },
      sameAs: IDENTITY,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${jetbrainsMono.variable}`}>
      <head>
        {IDENTITY.slice(0, 3).map((href) => (
          <link key={href} rel="me" href={href} />
        ))}
      </head>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(GRAPH) }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ClientEffects />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

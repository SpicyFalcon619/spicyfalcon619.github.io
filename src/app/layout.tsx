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
  title: 'Ahmad Maruf Hossain - Portfolio',
  description: 'CSE undergrad at UIU and lab Undergraduate Assistant. Blockchain competition finalist; research interests in human-centred AI, HCI and NLP.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Ahmad Maruf Hossain (SpicyFalcon619)',
    description: 'CSE undergrad at UIU. Nestly, interactive Field Guides, Drawer 378, and a path into ML and AI.',
    url: 'https://spicyfalcon619.github.io',
    images: [{ url: '/assets/preview.png', width: 1200, height: 630, alt: 'Portfolio of Ahmad Maruf Hossain' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', images: ['/assets/preview.png'] },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

// Tells search engines who this page is about. Only facts that are already shown on the page.
const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ahmad Maruf Hossain',
  alternateName: 'SpicyFalcon619',
  url: 'https://spicyfalcon619.github.io/',
  image: 'https://spicyfalcon619.github.io/assets/avatar-web.jpg',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'United International University' },
  sameAs: [
    'https://github.com/SpicyFalcon619',
    'https://www.linkedin.com/in/ahmad-maruf-hossain/',
    'https://orcid.org/0009-0007-2157-108X',
    'https://scholar.google.com/citations?user=q3q8rqAAAAAJ',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ClientEffects />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

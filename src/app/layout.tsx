import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { StructuredData } from '@/components/ui/StructuredData';

const siteUrl = 'https://seragmedia.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'SERAG MEDIA — إدارة إعلام احترافية في مصر',
    template: '%s | SERAG MEDIA',
  },
  description: 'شركة SERAG MEDIA المصرية المتخصصة في إدارة السوشيال ميديا، صناعة المحتوى، الإعلانات المدفوعة، توثيق تيك توك، وزيادة الوصول والانتشار. بخبرة 8+ سنوات و50+ عميل.',
  keywords: ['سوشيال ميديا', 'إدارة حسابات', 'صناعة محتوى', 'تيك توك', 'انستغرام', 'تسويق رقمي', 'إعلانات فيسبوك', 'توثيق حسابات', 'سيراج ميديا', 'SERAG MEDIA', 'مصر'],
  authors: [{ name: 'SERAG MEDIA' }],
  creator: 'SERAG MEDIA',
  publisher: 'SERAG MEDIA',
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
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    url: siteUrl,
    siteName: 'SERAG MEDIA',
    title: 'SERAG MEDIA — إدارة إعلام احترافية في مصر',
    description: 'شركة مصرية متخصصة في التسويق الإلكتروني وإدارة السوشيال ميديا. بنساعد العلامات التجارية تكبر وتوصل لجمهورها.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SERAG MEDIA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SERAG MEDIA — إدارة إعلام احترافية في مصر',
    description: 'خدماتنا: إدارة السوشيال ميديا، إنشاء المحتوى، الإعلانات المدفوعة، توثيق تيك توك.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="canonical" href={siteUrl} />
      </head>
      <body className="bg-brand-off-white text-brand-black antialiased flex flex-col min-h-screen">
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
        <StructuredData />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Cairo, Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';

import { locales, localeDirections, Locale } from '@/i18n/config';
import { AuthProvider } from '@/contexts/AuthContext';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
});

export const metadata: Metadata = {
  title: 'Invitify - ادعُ بأناقة!',
  description: 'منصة إنشاء بطاقات الدعوات الرقمية لجميع المناسبات',
  keywords: ['invitations', 'دعوات', 'cards', 'events', 'مناسبات'],
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate locale
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Get messages for the locale
  const messages = await getMessages();

  const dir = localeDirections[locale as Locale];
  const fontClass = locale === 'ar' ? cairo.variable : inter.variable;

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <head>
        {/* Google Fonts for Font Picker - Arabic Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&family=Amiri:wght@400;700&family=Almarai:wght@400;700&family=Changa:wght@400;500;700&family=Lateef&family=Scheherazade+New:wght@400;700&family=Noto+Naskh+Arabic:wght@400;500;700&family=Aref+Ruqaa:wght@400;700&family=Reem+Kufi:wght@400;500;700&family=Harmattan:wght@400;700&family=Mada:wght@400;500;700&family=Markazi+Text:wght@400;500;700&family=Mirza:wght@400;700&family=Rakkas&family=El+Messiri:wght@400;500;700&family=Lalezar&family=Lemonada:wght@400;500;700&family=Readex+Pro:wght@400;500;700&family=Noto+Kufi+Arabic:wght@400;500;700&family=Baloo+Bhaijaan+2:wght@400;500;700&family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=Vazirmatn:wght@400;500;700&family=Gulzar&family=Noto+Sans+Arabic:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        {/* Google Fonts for Font Picker - English Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&family=Great+Vibes&family=Roboto:wght@400;500;700&family=Open+Sans:wght@400;500;600;700&family=Lora:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&family=Dancing+Script:wght@400;500;700&family=Pacifico&family=Satisfy&family=Sacramento&family=Allura&family=Alex+Brush&family=Cormorant+Garamond:wght@400;500;600;700&family=Libre+Baskerville:wght@400;700&family=Raleway:wght@400;500;600;700&family=Quicksand:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${fontClass} ${inter.variable} ${cairo.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <AuthProvider>
            <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
              {children}
            </main>
            <Toaster
              position={dir === 'rtl' ? 'top-left' : 'top-right'}
              toastOptions={{
                duration: 4000,
                style: {
                  direction: dir,
                },
              }}
            />
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

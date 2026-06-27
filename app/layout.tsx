import localFont from 'next/font/local';
import type { Metadata } from 'next';
import './assets/globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL || ''),
  title: 'دختری | فروشگاه آنلاین لوازم آرایشی و بهداشتی',
  description:
    'فروشگاه دختری به صورت حضوری و آنلاین تحهیزات پزشکی را با بهترین قیمت بازار تامین کرده و به فروش می‌رساند. محصولات در دسته‌بندی‌های متفاوتی مانند فیزیوتراپی، تجهیزات بیمارستانی و ارتوپدی',
  generator: 'دختری',
  applicationName: 'دختری',
  openGraph: {
    title: `دختری | فروشگاه آنلاین لوازم آرایشی و بهداشتی`,
    description:
      'فروشگاه دختری به صورت حضوری و آنلاین تحهیزات پزشکی را با بهترین قیمت بازار تامین کرده و به فروش می‌رساند. محصولات در دسته‌بندی‌های متفاوتی مانند فیزیوتراپی، تجهیزات بیمارستانی و ارتوپدی',
    url: process.env.NEXT_PUBLIC_URL,
    siteName: 'دختری | فروشگاه آنلاین لوازم آرایشی و بهداشتی',
    images: [
      `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-192x192.png`,
      `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-256x256.png`,
      `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-384x384.png`,
      `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-512x512.png`,
    ],
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [new URL(`${process.env.NEXT_PUBLIC_URL}/favicon.ico`, `${process.env.NEXT_PUBLIC_URL}`)],
    apple: [
      {
        url: `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-192x192.png`,
        sizes: '192x192',
        type: 'image/png',
      },
      {
        url: `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-256x256.png`,
        sizes: '256x256',
        type: 'image/png',
      },
      {
        url: `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-384x384.png`,
        sizes: '384x384',
        type: 'image/png',
      },
      {
        url: `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-512x512.png`,
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  },
  manifest: `${process.env.NEXT_PUBLIC_URL}/manifest.webmanifest`,
  // other: {
  //   'enamad': '12636996',
  // },
};

const iranSans = localFont({
  variable: '--body-font-family',
  src: [
    {
      path: './assets/fonts/iran-sans-x-v.woff',
      weight: '400 700',
      style: 'normal',
    },
    {
      path: './assets/fonts/iran-sans-x-bold.woff',
      weight: '700',
      style: 'normal',
    },
    {
      path: './assets/fonts/iran-sans-x-medium.woff',
      weight: '500',
      style: 'normal',
    },
    {
      path: './assets/fonts/iran-sans-x-regular.woff',
      weight: '400',
      style: 'normal',
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${iranSans.className} antialiased`} suppressHydrationWarning={true}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

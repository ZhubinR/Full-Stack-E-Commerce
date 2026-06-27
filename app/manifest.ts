import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'دختری',
    short_name: 'Dokhtari',
    description: 'فروشگاه اینترنتی لوازم آرایشی و بهداشتی',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff',
    theme_color: '#FE5856',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
      {
        src: `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-192x192.png`,
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-256x256.png`,
        sizes: '256x256',
        type: 'image/png',
      },
      {
        src: `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-384x384.png`,
        sizes: '384x384',
        type: 'image/png',
      },
      {
        src: `${process.env.NEXT_PUBLIC_URL}/images/meta/icon-512x512.png`,
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}

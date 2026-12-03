import type { Metadata, Viewport } from 'next';
import './globals.css';
import { PWARegister } from '@/components/PWARegister';

const appUrl = process.env.NEXT_PUBLIC_APP_URL?.trim() || 'https://viti-campo.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  alternates: {
    canonical: 'https://viti-campo.vercel.app',
  },
  applicationName: 'VitiCampo',
  title: {
    default: 'VitiCampo',
    template: '%s | VitiCampo',
  },
  description:
    'VitiCampo ofrece diagnósticos fitosanitarios con IA en 3 pasos para asesores vitícolas y viñedos.',
  keywords: ['diagnóstico fitosanitario', 'viñedos', 'asesores vitícolas', 'inteligencia artificial', 'viticultura', 'malbec'],
  manifest: '/manifest.json',
  openGraph: {
    title: 'VitiCampo - Diagnóstico fitosanitario con IA para viñedos',
    description:
      'Diagnóstico técnico en 3 pasos para asesores vitícolas, con apoyo de inteligencia artificial.',
    url: appUrl,
    siteName: 'VitiCampo',
    locale: 'es_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VitiCampo',
    description: 'Diagnóstico fitosanitario con IA en 3 pasos para asesores vitícolas.',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'VitiCampo',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  themeColor: '#4A1525',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="VitiCampo" />
        <meta name="google-site-verification" content="DPcc5jLljZVVwPZfHYmKU7UB7LwZVMB_d_LA3LhrfTA" />
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased">
        <PWARegister />
        {children}
      </body>
    </html>
  );
}

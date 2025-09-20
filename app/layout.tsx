import './globals.css';
import { Inter } from 'next/font/google';
import ClientProviders from './ClientProviders'; 

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'HealthCare Nabha - Telemedicine Platform',
  description:
    'Multilingual telemedicine platform for rural healthcare in Nabha. Secure video consultations, AI symptom checker, and digital health records.',
  keywords:
    'telemedicine, healthcare, rural health, video consultation, symptom checker, Nabha, Punjab',
  authors: [{ name: 'HealthCare Nabha Team' }],
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'HealthCare Nabha - Telemedicine Platform',
    description:
      'Access quality healthcare from rural areas with our multilingual telemedicine platform',
    url: 'https://healthcare-nabha.com',
    siteName: 'HealthCare Nabha',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HealthCare Nabha - Telemedicine Platform',
    description:
      'Access quality healthcare from rural areas with our multilingual telemedicine platform',
  },
};

export const viewport = {
  themeColor: '#3B82F6',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Wrap client-only features here */}
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}

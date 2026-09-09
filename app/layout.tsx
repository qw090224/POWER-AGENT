import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { LocaleProvider } from '@/components/locale-provider';
import '@/components/portal.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: '华电国际业务协同平台 | CHDOI',
  description:
    '华电海投与华电环球国际业务协同门户，覆盖建设、生产技术、科研研发、电力交易及分级知识库；保留原电力专利与智能体应用。',
  openGraph: {
    title: '华电国际业务协同平台 | CHDOI',
    description:
      'A bilingual power intelligence portal for patents, PV forecasting, storage, trading, fault diagnosis, operations and OPCOM market references.',
    type: 'website',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '华电国际业务协同平台 | CHDOI',
    description:
      'A bilingual power intelligence portal for patents, PV forecasting, storage, trading, fault diagnosis, operations and OPCOM market references.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}

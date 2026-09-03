import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: '电力发明专利及智能体应用 | Power Patent Agent Portal',
  description:
    '中英文双语电力智能应用门户，覆盖电力发明专利、光功率预测、储能、电力交易、故障诊断、运维和 OPCOM 市场参考。',
  openGraph: {
    title: '电力发明专利及智能体应用 | Power Patent Agent Portal',
    description:
      'A bilingual power intelligence portal for patents, PV forecasting, storage, trading, fault diagnosis, operations and OPCOM market references.',
    type: 'website',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '电力发明专利及智能体应用 | Power Patent Agent Portal',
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
        {children}
      </body>
    </html>
  );
}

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
  title: '电力发明专利及智能体应用',
  description:
    '电力发明专利、光功率预测、储能、电力交易、故障诊断、运维和 OPCOM 市场参考。',
  openGraph: {
    title: '电力发明专利及智能体应用',
    description:
      '集成光功率预测窗口、储能、交易、故障诊断、运维、OPCOM 市场参考和安全约束校验的一体化电力智能应用站点。',
    type: 'website',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '电力发明专利及智能体应用',
    description:
      '集成光功率预测窗口、储能、交易、故障诊断、运维、OPCOM 市场参考和安全约束校验的一体化电力智能应用站点。',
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

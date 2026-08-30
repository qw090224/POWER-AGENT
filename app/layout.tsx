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
    '面向配网故障处置的电力发明专利方案、智能体应用架构与 API 调用规则。',
  openGraph: {
    title: '电力发明专利及智能体应用',
    description:
      '时空电力图谱、多智能体协同和安全约束校验的一体化专利应用站点。',
    type: 'website',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '电力发明专利及智能体应用',
    description:
      '时空电力图谱、多智能体协同和安全约束校验的一体化专利应用站点。',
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

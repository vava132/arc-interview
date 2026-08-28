import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Arc Interview｜AI 面试差距诊断',
  description: '基于 JD 与简历生成针对性面试、连续追问，并用回答原话定位能力缺口。',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { TopNav } from '@/components/layout/top-nav';
import { MobileNav } from '@/components/layout/mobile-nav';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'AI案例展示门户',
  description: '制造、医疗、电商行业AI应用案例展示 - 降本增效真实案例',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${inter.variable} antialiased`}>
      <body className={`${inter.className} min-h-screen`}>
        <TopNav />
        <main className="min-h-screen pt-16 pb-20 md:pb-0">
          {/* pt-16: offset for fixed top nav (64px)
              pb-20: offset for mobile bottom nav (hidden on md+) */}
          {children}
        </main>
        <MobileNav />
      </body>
    </html>
  );
}

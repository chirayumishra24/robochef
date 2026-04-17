import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Scene } from '@/components/3D/Scene';
import { GradeProvider } from '@/context/GradeContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'RoboChef Machine - The Future Food Factory',
  description: 'Interactive gamified educational activity for kids',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {/* Render 3D Scene absolutely in background */}
        <Scene />
        {/* Render children in foreground context */}
        <GradeProvider>
          {children}
        </GradeProvider>
      </body>
    </html>
  );
}


import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hama Info Tech | Websites, Apps & IT Support',
  description:
    'Hama Info Tech — websites, mobile apps, IT support and digital tools for businesses in Nigeria. A division of Hama Enterprise Ng (CAC RC 8827959).',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://hama-info-tech.vercel.app'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

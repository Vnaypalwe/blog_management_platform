import './globals.css';
import { Inter } from 'next/font/google';
import RetroEffects from '@/components/RetroEffects';
import { Providers } from './providers'; 

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'StackStories - Tech, Art & Finance Blog',
  description:
    'A retro-styled blog about technology, art, and finance with a pixel aesthetic',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={inter.className}>
        <Providers>
          <RetroEffects />
          <main className="flex-grow bg-[#020213]">{children}</main>
        </Providers>
      </body>
    </html>
  );
}

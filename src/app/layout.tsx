import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DOOMS NIGHT — GDG on Campus NSEC · 14–20 Dec 2026',
  description:
    "DOOMS NIGHT — the world isn't ending. It's being rebuilt. A week-long build event by GDG on Campus NSEC, 14–20 December 2026.",
  icons: {
    icon: [
      { url: '/favicon.ico?v=3', type: 'image/x-icon' },
      { url: '/icon.png?v=3', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=3',
    apple: '/icon.png?v=3',
  },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#030504' };

// Adds the `lite` class (phones / touch) before first paint so heavy FX never start.
const liteScript = `try{var l=matchMedia('(pointer:coarse)').matches||innerWidth<820;if(l)document.documentElement.classList.add('lite')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: liteScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Chakra+Petch:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="locked" suppressHydrationWarning>{children}</body>
    </html>
  );
}

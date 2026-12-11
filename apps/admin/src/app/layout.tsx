import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SAV GO — Administration',
  description: 'Panel d\'administration SAV Livraison Duékoué',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="bg-sav-bg text-sav-text">
        {children}
      </body>
    </html>
  );
}

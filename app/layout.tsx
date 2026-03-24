import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Sim Racing Marketplace',
  description: 'Peer-to-peer marketplace for sim racing digital products'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-20 border-b border-zinc-800 bg-bg/90 backdrop-blur">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold text-accent">SimMarket</Link>
            <div className="flex gap-4 text-sm text-zinc-300">
              <Link href="/">Marketplace</Link>
              <Link href="/seller">Seller Dashboard</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}

import './globals.css';
import Link from 'next/link';
import { Toaster } from 'sonner';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header className="border-b p-4 flex gap-4">
          <Link href="/">GTA5RP Money</Link>
          <Link href="/app">Кабинет</Link>
          <Link href="/admin">Админ</Link>
        </header>
        <main className="max-w-6xl mx-auto p-4">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}

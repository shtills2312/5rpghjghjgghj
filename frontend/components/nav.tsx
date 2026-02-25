import Link from 'next/link';
export function Nav() {
  return <nav className="flex gap-4 p-4 border-b border-slate-800"><Link href="/">Landing</Link><Link href="/app">App</Link><Link href="/admin">Admin</Link></nav>;
}

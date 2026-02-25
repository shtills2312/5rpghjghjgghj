import Link from 'next/link';
export default function Landing() { return <main className="p-8"><h1 className="text-3xl font-bold">GTA 5 RP Money Tracker</h1><p className="mt-2 text-slate-300">Учет доходов/расходов персонажей, цели, бюджеты, аналитика.</p><div className="mt-4"><Link className="underline" href="/auth/login">Войти</Link></div></main>; }

import Link from 'next/link';

export default function Landing() {
  return (
    <section className="grid md:grid-cols-2 gap-6 items-center">
      <div>
        <h1 className="text-4xl font-bold mb-3">Учёт денег GTA 5 RP</h1>
        <p className="text-slate-600 dark:text-slate-300 mb-6">Дашборд персонажа, бюджеты, цели, аналитика, экспорт CSV и админ-панель.</p>
        <div className="flex gap-3">
          <Link href="/auth/register" className="px-4 py-2 rounded bg-black text-white">Начать</Link>
          <Link href="/auth/login" className="px-4 py-2 rounded border">Войти</Link>
        </div>
      </div>
      <div className="card">
        <ul className="list-disc pl-5 space-y-2">
          <li>Баланс и операции по персонажам</li>
          <li>Фильтры, категории, бюджеты, шаблоны</li>
          <li>RBAC USER/ADMIN и защита API</li>
        </ul>
      </div>
    </section>
  );
}

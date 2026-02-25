'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

type Character = { id: string; nickname: string; code: string; server?: string };

export default function AppPage() {
  const [items, setItems] = useState<Character[]>([]);
  const [form, setForm] = useState({ nickname: '', code: '', server: '' });
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : '';
  useEffect(() => { api.get('/characters', { headers: { Authorization: `Bearer ${token}` } }).then(r => setItems(r.data)); }, [token]);
  const create = async () => {
    await api.post('/characters', form, { headers: { Authorization: `Bearer ${token}` } });
    const r = await api.get('/characters', { headers: { Authorization: `Bearer ${token}` } });
    setItems(r.data);
  };
  return <div className="space-y-4"><div className="card"><h1 className="text-2xl font-bold">Персонажи</h1><div className="grid md:grid-cols-4 gap-2 mt-2"><input className="border p-2" placeholder="nickname" onChange={e=>setForm({...form,nickname:e.target.value})}/><input className="border p-2" placeholder="code" onChange={e=>setForm({...form,code:e.target.value})}/><input className="border p-2" placeholder="server" onChange={e=>setForm({...form,server:e.target.value})}/><button onClick={create} className="bg-black text-white rounded">Создать</button></div></div><div className="grid gap-3">{items.map(c=><Link className="card" key={c.id} href={`/app/${c.id}/dashboard`}>{c.nickname} ({c.code})</Link>)}</div></div>;
}

'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function Transactions({ params }: { params: { characterId: string } }) {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState({ type: 'INCOME', amount: 1000, reasonText: '' });
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : '';
  const load = () => api.get(`/transactions/${params.characterId}`, { headers: { Authorization: `Bearer ${token}` } }).then(r => setItems(r.data.items));
  useEffect(load, [params.characterId]);
  const add = async () => { await api.post(`/transactions/${params.characterId}`, form, { headers: { Authorization: `Bearer ${token}` } }); load(); };
  const del = async (id: string) => { if (!confirm('Удалить?')) return; await api.delete(`/transactions/${params.characterId}/${id}`, { headers: { Authorization: `Bearer ${token}` } }); load(); };
  return <div className="space-y-4"><div className="card grid md:grid-cols-4 gap-2"><select className="border p-2" onChange={e=>setForm({...form,type:e.target.value})}><option>INCOME</option><option>EXPENSE</option></select><input type="number" className="border p-2" onChange={e=>setForm({...form,amount:Number(e.target.value)})}/><input className="border p-2" placeholder="Причина" onChange={e=>setForm({...form,reasonText:e.target.value})}/><button onClick={add} className="bg-black text-white rounded">Добавить</button></div><div className="grid gap-2">{items.map(t=><div key={t.id} className="card flex justify-between"><span>{t.type} ${t.amount} — {t.reasonText}</span><button onClick={()=>del(t.id)} className="text-red-500">Удалить</button></div>)}</div></div>;
}

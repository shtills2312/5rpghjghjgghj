'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function Dashboard({ params }: { params: { characterId: string } }) {
  const [summary, setSummary] = useState<any>(null);
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : '';
  useEffect(() => { api.get(`/transactions/${params.characterId}/summary`, { headers: { Authorization: `Bearer ${token}` } }).then(r => setSummary(r.data)); }, [params.characterId, token]);
  if (!summary) return <div className="card">Loading...</div>;
  return <div className="grid md:grid-cols-4 gap-3">{['balance','today','week','month'].map(k=><div key={k} className="card"><div className="text-sm text-slate-500">{k}</div><div className="text-2xl font-bold">${summary[k]}</div></div>)}</div>;
}

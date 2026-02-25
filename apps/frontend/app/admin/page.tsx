'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function AdminPage() {
  const [metrics, setMetrics] = useState<any>();
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : '';
  useEffect(() => { api.get('/admin/metrics', { headers: { Authorization: `Bearer ${token}` } }).then(r => setMetrics(r.data)).catch(()=>setMetrics({error:'Нет доступа'})); }, [token]);
  return <div className="card"><h1 className="text-2xl font-bold">Админ</h1><pre>{JSON.stringify(metrics, null, 2)}</pre></div>;
}

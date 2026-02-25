'use client';
import { useState } from 'react';
import { z } from 'zod';
import { API_URL } from '../../../lib/api';
const schema = z.object({ email: z.string().email(), password: z.string().min(8) });
export default function LoginPage() {
  const [email, setEmail] = useState('admin@gta.local');
  const [password, setPassword] = useState('Admin12345!');
  const [msg, setMsg] = useState('');
  return <main className="p-8 max-w-md"><h2 className="text-2xl mb-4">Login</h2><input className="w-full mb-2 text-black" value={email} onChange={(e)=>setEmail(e.target.value)} /><input type="password" className="w-full mb-2 text-black" value={password} onChange={(e)=>setPassword(e.target.value)} /><button className="card" onClick={async()=>{const d=schema.parse({email,password});const r=await fetch(`${API_URL}/auth/login`,{method:'POST',headers:{'content-type':'application/json'},credentials:'include',body:JSON.stringify(d)});setMsg(await r.text());}}>Войти</button><pre className="mt-2 whitespace-pre-wrap">{msg}</pre></main>;
}

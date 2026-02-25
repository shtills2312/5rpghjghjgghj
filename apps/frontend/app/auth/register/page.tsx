'use client';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from '@/lib/api';
import { toast } from 'sonner';

const schema = z.object({ email: z.string().email(), password: z.string().min(6) });

export default function RegisterPage() {
  const { register, handleSubmit } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  const onSubmit = async (v: z.infer<typeof schema>) => {
    const { data } = await api.post('/auth/register', v);
    localStorage.setItem('accessToken', data.accessToken);
    toast.success('Регистрация успешна');
  };
  return <form onSubmit={handleSubmit(onSubmit)} className="card max-w-md mx-auto space-y-3"><h1 className="text-2xl font-bold">Регистрация</h1><input className="border p-2 w-full" placeholder="Email" {...register('email')} /><input type="password" className="border p-2 w-full" placeholder="Пароль" {...register('password')} /><button className="px-4 py-2 bg-black text-white rounded">Создать аккаунт</button></form>;
}

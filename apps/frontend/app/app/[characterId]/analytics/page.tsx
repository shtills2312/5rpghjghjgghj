'use client';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const data = [
  { day: 'Mon', value: 12000 },
  { day: 'Tue', value: 14000 },
  { day: 'Wed', value: 9000 },
  { day: 'Thu', value: 18000 },
  { day: 'Fri', value: 22000 }
];

export default function AnalyticsPage() {
  return <div className="card h-80"><h1 className="text-2xl font-bold mb-3">График по дням</h1><ResponsiveContainer width="100%" height="100%"><LineChart data={data}><XAxis dataKey="day"/><YAxis/><Line type="monotone" dataKey="value" stroke="#2563eb"/></LineChart></ResponsiveContainer></div>;
}

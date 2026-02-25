'use client';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
const data = [{name:'Mon',v:100},{name:'Tue',v:130},{name:'Wed',v:90}];
export default function AnalyticsPage() { return <main className="p-8"><h2>Analytics</h2><LineChart width={500} height={300} data={data}><Line type="monotone" dataKey="v" stroke="#22c55e"/><CartesianGrid stroke="#334155"/><XAxis dataKey="name"/><YAxis/><Tooltip/></LineChart></main>; }

'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Users, TrendingUp, AlertTriangle, UserCheck } from 'lucide-react';
import { MOCK_LEADS, LEAD_SOURCE_DATA, REGION_DATA, HEATMAP_DATA, RFM_STUDENTS } from '@/lib/mockData';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.3 } } };
const HOURS = ['6h', '7h', '8h', '9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h', '19h', '20h', '21h', '22h', '23h'];
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const TT = { fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' };
const FUNNEL = [{ stage: 'Tổng Lead', value: 28, color: '#3b82f6' }, { stage: 'Quan tâm', value: 20, color: '#60a5fa' }, { stage: 'Tư vấn', value: 12, color: '#93c5fd' }, { stage: 'Đăng ký', value: 7, color: '#bfdbfe' }, { stage: 'Nhập học', value: 5, color: '#dbeafe' }];
const MAJOR = [{ name: 'CNTT', value: 8 }, { name: 'QTKD', value: 7 }, { name: 'Marketing', value: 5 }, { name: 'Ngôn ngữ Anh', value: 4 }, { name: 'KT Phần mềm', value: 6 }];
const SEG = [
    { name: 'Loyal', value: MOCK_LEADS.filter(l => l.segment === 'Loyal').length, color: '#10b981' },
    { name: 'Promising', value: MOCK_LEADS.filter(l => l.segment === 'Promising').length, color: '#3b82f6' },
    { name: 'At Risk', value: MOCK_LEADS.filter(l => l.segment === 'At Risk').length, color: '#f59e0b' },
    { name: 'Lost', value: MOCK_LEADS.filter(l => l.segment === 'Lost').length, color: '#ef4444' },
    { name: 'New', value: MOCK_LEADS.filter(l => l.segment === 'New').length, color: '#94a3b8' },
];

export default function RFMReport() {
    return (
        <div className="p-6 overflow-auto" style={{ background: 'var(--bg)' }}>
            <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-5 max-w-[1400px]">
                <div className="grid grid-cols-4 gap-4">
                    {[{ icon: <Users size={18} />, l: 'Tổng lead', v: 28 }, { icon: <UserCheck size={18} />, l: 'Loyal', v: SEG[0].value }, { icon: <AlertTriangle size={18} />, l: 'At Risk', v: SEG[2].value }, { icon: <TrendingUp size={18} />, l: 'Conversion', v: '18%' }].map((k, i) => (
                        <motion.div key={i} variants={fadeUp} className="kpi"><div style={{ color: 'var(--blue-500)' }} className="mb-2">{k.icon}</div><div className="t-kpi">{k.v}</div><div className="t-cap mt-0.5">{k.l}</div></motion.div>
                    ))}
                </div>
                <div className="grid grid-cols-12 gap-5">
                    <motion.div variants={fadeUp} className="col-span-4 card">
                        <h3 className="t-h2 mb-4">Phân nhóm RFM</h3>
                        <ResponsiveContainer width="100%" height={190}><PieChart><Pie data={SEG} dataKey="value" cx="50%" cy="50%" outerRadius={75} innerRadius={38} paddingAngle={3} strokeWidth={0}>{SEG.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie><Tooltip contentStyle={TT} /></PieChart></ResponsiveContainer>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">{SEG.map(s => <span key={s.name} className="flex items-center gap-1.5 t-cap"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />{s.name} ({s.value})</span>)}</div>
                    </motion.div>
                    <motion.div variants={fadeUp} className="col-span-4 card">
                        <h3 className="t-h2 mb-4">Nguồn lead</h3>
                        <ResponsiveContainer width="100%" height={190}><PieChart><Pie data={LEAD_SOURCE_DATA} dataKey="value" cx="50%" cy="50%" outerRadius={75} innerRadius={38} paddingAngle={3} strokeWidth={0}>{LEAD_SOURCE_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie><Tooltip contentStyle={TT} /></PieChart></ResponsiveContainer>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">{LEAD_SOURCE_DATA.map(s => <span key={s.name} className="flex items-center gap-1.5 t-cap"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />{s.name} ({s.value}%)</span>)}</div>
                    </motion.div>
                    <motion.div variants={fadeUp} className="col-span-4 card">
                        <h3 className="t-h2 mb-4">Funnel chuyển đổi</h3>
                        <div className="space-y-2.5 py-1">{FUNNEL.map((f, i) => { const pct = Math.round((f.value / FUNNEL[0].value) * 100); return (<div key={i}><div className="flex justify-between t-cap mb-1"><span>{f.stage}</span><span className="font-semibold" style={{ color: 'var(--text-1)' }}>{f.value}</span></div><div className="h-5 rounded-lg overflow-hidden" style={{ background: 'var(--border-light)' }}><motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.7, delay: i * 0.1 }} className="h-full rounded-lg" style={{ backgroundColor: f.color }} /></div></div>); })}</div>
                    </motion.div>
                </div>
                <div className="grid grid-cols-12 gap-5">
                    <motion.div variants={fadeUp} className="col-span-5 card">
                        <h3 className="t-h2 mb-4">Phân bố theo vùng</h3>
                        <ResponsiveContainer width="100%" height={200}><BarChart data={REGION_DATA} layout="vertical"><XAxis type="number" hide /><YAxis dataKey="region" type="category" tick={{ fontSize: 11, fill: '#64748b' }} width={70} axisLine={false} tickLine={false} /><Tooltip contentStyle={TT} /><Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={16} fill="#3b82f6" /></BarChart></ResponsiveContainer>
                    </motion.div>
                    <motion.div variants={fadeUp} className="col-span-7 card">
                        <h3 className="t-h2 mb-4">Phân bố ngành</h3>
                        <ResponsiveContainer width="100%" height={200}><BarChart data={MAJOR}><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" /><XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} /><YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} /><Tooltip contentStyle={TT} /><Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={24} fill="#3b82f6" /></BarChart></ResponsiveContainer>
                    </motion.div>
                </div>
                <motion.div variants={fadeUp} className="card">
                    <h3 className="t-h2 mb-4">Heatmap tương tác</h3>
                    <div className="grid mb-1" style={{ gridTemplateColumns: '30px repeat(18,1fr)' }}><div />{HOURS.map(h => <div key={h} className="text-[8px] text-center" style={{ color: 'var(--text-3)' }}>{h}</div>)}</div>
                    {HEATMAP_DATA.map((row, di) => (<div key={di} className="grid gap-[2px] mb-[2px]" style={{ gridTemplateColumns: '30px repeat(18,1fr)' }}><div className="text-[9px] font-medium flex items-center" style={{ color: 'var(--text-3)' }}>{DAYS[di]}</div>{row.slice(6, 24).map((v, hi) => { const i = v / 90; const bg = i < 0.15 ? '#dbeafe' : i < 0.3 ? '#93c5fd' : i < 0.5 ? '#60a5fa' : i < 0.7 ? '#3b82f6' : '#1d4ed8'; return <div key={hi} className="w-full aspect-square rounded-sm" style={{ backgroundColor: bg }} /> })}</div>))}
                </motion.div>
                <motion.div variants={fadeUp} className="card">
                    <h3 className="t-h2 mb-4">Leads cần chú ý</h3>
                    <table className="w-full text-sm"><thead><tr style={{ borderBottom: '1px solid var(--border)' }}>{['Tên', 'SĐT', 'Lần cuối', 'Freq', 'Engage', 'Segment'].map(h => <th key={h} className="text-left py-2 t-label">{h}</th>)}</tr></thead>
                        <tbody>{RFM_STUDENTS.map(s => (<tr key={s.name} className="hover:bg-black/[0.015] transition-colors" style={{ borderBottom: '1px solid var(--border-light)' }}><td className="py-2.5 t-h3">{s.name}</td><td className="py-2.5 t-body">{s.phone}</td><td className="py-2.5 text-[11px]" style={{ color: 'var(--red)' }}>{s.lastContact}</td><td className="py-2.5 t-body text-center">{s.frequency}</td><td className="py-2.5"><div className="flex items-center gap-1"><div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-light)' }}><div className="h-full rounded-full" style={{ width: `${s.engagement}%`, background: 'var(--blue-500)' }} /></div><span className="t-cap">{s.engagement}</span></div></td><td className="py-2.5"><span className={`badge ${s.segment === 'At Risk' ? 'badge-warm' : 'badge-hot'}`}>{s.segment}</span></td></tr>))}</tbody></table>
                </motion.div>
            </motion.div>
        </div>
    );
}

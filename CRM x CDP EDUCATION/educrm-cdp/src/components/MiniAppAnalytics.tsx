'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, AreaChart, Area, CartesianGrid, Legend } from 'recharts';
import { Users, Target, TrendingUp, Zap } from 'lucide-react';
import { RIASEC_DATA, MINIGAME_FUNNEL, MOCK_LEADS, HEATMAP_DATA, LEAD_SOURCE_DATA } from '@/lib/mockData';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.3 } } };
const HOURS = ['6h', '7h', '8h', '9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h', '19h', '20h', '21h', '22h', '23h'];
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const TT = { fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' };

const ENGAGEMENT = [
    { date: 'T2', quizPlayer: 45, normal: 20 }, { date: 'T3', quizPlayer: 52, normal: 22 },
    { date: 'T4', quizPlayer: 60, normal: 25 }, { date: 'T5', quizPlayer: 55, normal: 18 },
    { date: 'T6', quizPlayer: 70, normal: 28 }, { date: 'T7', quizPlayer: 85, normal: 30 },
    { date: 'CN', quizPlayer: 80, normal: 35 },
];

export default function MiniAppAnalytics() {
    const quizPlayers = MOCK_LEADS.filter(l => l.quizCompleted).length;
    const total = MOCK_LEADS.length;
    const quizRate = Math.round((quizPlayers / total) * 100);
    const avgScore = Math.round(MOCK_LEADS.reduce((a, l) => a + (l.leadScore || 0), 0) / total);

    return (
        <div className="p-6 overflow-auto" style={{ background: 'var(--bg)' }}>
            <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-5 max-w-[1400px]">

                {/* KPIs */}
                <div className="grid grid-cols-4 gap-4">
                    {[
                        { icon: <Users size={18} />, l: 'Leads chơi quiz', v: quizPlayers, sub: `${quizRate}% tổng lead` },
                        { icon: <Target size={18} />, l: 'Completion rate', v: `${quizRate}%`, sub: '+5% vs tháng trước' },
                        { icon: <TrendingUp size={18} />, l: 'Conversion Rate', v: '17.5%', sub: 'Quiz → Nhập học' },
                        { icon: <Zap size={18} />, l: 'Avg Interest Score', v: avgScore, sub: 'Trên thang 100' },
                    ].map((k, i) => (
                        <motion.div key={i} variants={fadeUp} className="kpi">
                            <div style={{ color: 'var(--blue-500)' }} className="mb-2">{k.icon}</div>
                            <div className="t-kpi">{k.v}</div>
                            <div className="t-cap mt-0.5">{k.l}</div>
                            <div className="text-[10px] mt-1" style={{ color: 'var(--green)' }}>{k.sub}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Row 1 */}
                <div className="grid grid-cols-12 gap-5">
                    <motion.div variants={fadeUp} className="col-span-5 card">
                        <h3 className="t-h2 mb-4">RIASEC Distribution</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart><Pie data={RIASEC_DATA} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={80} innerRadius={42} paddingAngle={3} strokeWidth={0}>
                                {RIASEC_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie><Tooltip contentStyle={TT} /></PieChart>
                        </ResponsiveContainer>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
                            {RIASEC_DATA.map(r => <span key={r.type} className="flex items-center gap-1.5 t-cap"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: r.color }} />{r.desc} ({r.count})</span>)}
                        </div>
                    </motion.div>
                    <motion.div variants={fadeUp} className="col-span-7 card">
                        <h3 className="t-h2 mb-4">Top Career Orientation Segments</h3>
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={RIASEC_DATA} layout="vertical"><XAxis type="number" hide /><YAxis dataKey="desc" type="category" tick={{ fontSize: 11, fill: '#64748b' }} width={75} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={TT} /><Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={18}>{RIASEC_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}</Bar></BarChart>
                        </ResponsiveContainer>
                    </motion.div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-12 gap-5">
                    <motion.div variants={fadeUp} className="col-span-7 card">
                        <h3 className="t-h2 mb-4">Engagement: Quiz Players vs Normal Leads</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <AreaChart data={ENGAGEMENT}><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" /><XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} /><YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
                                <Tooltip contentStyle={TT} /><Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                                <Area type="monotone" dataKey="quizPlayer" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.08} strokeWidth={2} name="Quiz Players" />
                                <Area type="monotone" dataKey="normal" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.05} strokeWidth={2} name="Normal Leads" /></AreaChart>
                        </ResponsiveContainer>
                    </motion.div>
                    <motion.div variants={fadeUp} className="col-span-5 card">
                        <h3 className="t-h2 mb-4">Conversion Funnel</h3>
                        <div className="space-y-3 py-1">
                            {MINIGAME_FUNNEL.map((f, i) => {
                                const pct = Math.round((f.count / MINIGAME_FUNNEL[0].count) * 100); return (
                                    <div key={i}><div className="flex justify-between t-cap mb-1"><span>{f.stage}</span><span className="font-semibold" style={{ color: 'var(--text-1)' }}>{f.count}</span></div>
                                        <div className="h-5 rounded-lg overflow-hidden" style={{ background: 'var(--border-light)' }}>
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.7, delay: i * 0.1 }} className="h-full rounded-lg flex items-center justify-end pr-2" style={{ backgroundColor: f.color }}>
                                                <span className="text-white text-[10px] font-bold">{pct}%</span></motion.div></div></div>);
                            })}
                        </div>
                    </motion.div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-12 gap-5">
                    <motion.div variants={fadeUp} className="col-span-4 card">
                        <h3 className="t-h2 mb-4">Lead Source Comparison</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart><Pie data={LEAD_SOURCE_DATA} dataKey="value" cx="50%" cy="50%" outerRadius={75} innerRadius={38} paddingAngle={3} strokeWidth={0}>
                                {LEAD_SOURCE_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie><Tooltip contentStyle={TT} /></PieChart>
                        </ResponsiveContainer>
                        <div className="space-y-1 mt-3">{LEAD_SOURCE_DATA.map(s => (
                            <div key={s.name} className="flex items-center justify-between t-cap"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />{s.name}</span><span className="font-semibold" style={{ color: 'var(--text-1)' }}>{s.value}%</span></div>
                        ))}</div>
                    </motion.div>
                    <motion.div variants={fadeUp} className="col-span-8 card">
                        <h3 className="t-h2 mb-4">Lead Interest Heatmap</h3>
                        <div className="grid mb-1" style={{ gridTemplateColumns: '30px repeat(18,1fr)' }}>
                            <div />{HOURS.map(h => <div key={h} className="text-[8px] text-center" style={{ color: 'var(--text-3)' }}>{h}</div>)}
                        </div>
                        {HEATMAP_DATA.map((row, di) => (
                            <div key={di} className="grid gap-[2px] mb-[2px]" style={{ gridTemplateColumns: '30px repeat(18,1fr)' }}>
                                <div className="text-[9px] font-medium flex items-center" style={{ color: 'var(--text-3)' }}>{DAYS[di]}</div>
                                {row.slice(6, 24).map((v, hi) => {
                                    const intensity = v / 90; const bg = intensity < 0.15 ? '#dbeafe' : intensity < 0.3 ? '#93c5fd' : intensity < 0.5 ? '#60a5fa' : intensity < 0.7 ? '#3b82f6' : '#1d4ed8';
                                    return <div key={hi} className="w-full aspect-square rounded-sm" style={{ backgroundColor: bg }} title={`${DAYS[di]} ${HOURS[hi]}: ${v}`} />;
                                })}
                            </div>
                        ))}
                        <div className="flex items-center gap-1 mt-2"><span className="text-[9px]" style={{ color: 'var(--text-3)' }}>Thấp</span>
                            {['#dbeafe', '#93c5fd', '#60a5fa', '#3b82f6', '#1d4ed8'].map(c => <div key={c} className="w-5 h-2.5 rounded-sm" style={{ backgroundColor: c }} />)}
                            <span className="text-[9px]" style={{ color: 'var(--text-3)' }}>Cao</span></div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}

'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, AreaChart, Area, CartesianGrid, Legend } from 'recharts';
import { Users, Gamepad2, Target, TrendingUp, Clock, Zap } from 'lucide-react';
import { RIASEC_DATA, MINIGAME_FUNNEL, MOCK_LEADS, HEATMAP_DATA } from '@/lib/mockData';

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const HOURS = ['6h', '7h', '8h', '9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h', '19h', '20h', '21h', '22h', '23h'];
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

const ENGAGEMENT = [
    { date: 'T2', minigame: 45, normal: 20 }, { date: 'T3', minigame: 52, normal: 22 },
    { date: 'T4', minigame: 60, normal: 25 }, { date: 'T5', minigame: 55, normal: 18 },
    { date: 'T6', minigame: 70, normal: 28 }, { date: 'T7', minigame: 85, normal: 30 },
    { date: 'CN', minigame: 80, normal: 35 },
];

export default function MinigameAnalytics() {
    const totalPlayers = MOCK_LEADS.filter(l => l.minigamePlayed).length;
    const quizCompletions = MOCK_LEADS.filter(l => l.quizCompleted).length;
    const avgScore = Math.round(MOCK_LEADS.filter(l => l.leadScore).reduce((a, l) => a + (l.leadScore || 0), 0) / MOCK_LEADS.length);

    return (
        <div className="flex-1 overflow-auto bg-gray-50 dark:bg-slate-900 p-6">
            <motion.div variants={container} initial="hidden" animate="visible" className="space-y-5">

                {/* KPI Row */}
                <motion.div variants={item} className="grid grid-cols-4 gap-4">
                    {[
                        { icon: <Gamepad2 size={20} />, label: 'Chơi Minigame', value: '200', sub: '+23% vs tháng trước', cls: 'kpi-purple', iconCls: 'text-purple-500' },
                        { icon: <Target size={20} />, label: 'Hoàn thành Quiz', value: String(quizCompletions), sub: `${Math.round((quizCompletions / MOCK_LEADS.length) * 100)}% tổng lead`, cls: 'kpi-blue', iconCls: 'text-blue-500' },
                        { icon: <TrendingUp size={20} />, label: 'Conversion Rate', value: '17.5%', sub: 'Minigame → Nhập học', cls: 'kpi-green', iconCls: 'text-emerald-500' },
                        { icon: <Zap size={20} />, label: 'Lead Score TB', value: String(avgScore), sub: 'Minigame players', cls: 'kpi-red', iconCls: 'text-red-500' },
                    ].map((kpi, i) => (
                        <motion.div key={i} whileHover={{ y: -3, scale: 1.01 }} className={`${kpi.cls} rounded-2xl p-4 cursor-default`}>
                            <div className={`${kpi.iconCls} mb-2`}>{kpi.icon}</div>
                            <div className="text-2xl font-bold text-gray-800 dark:text-white">{kpi.value}</div>
                            <div className="text-[11px] text-gray-500 dark:text-gray-400">{kpi.label}</div>
                            <div className="text-[10px] text-emerald-600 mt-1">{kpi.sub}</div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Charts Row 1 */}
                <div className="grid grid-cols-12 gap-5">
                    {/* RIASEC Distribution */}
                    <motion.div variants={item} className="col-span-5 glass-card p-5">
                        <h3 className="text-sm font-bold text-gray-700 dark:text-white mb-3">🧠 Phân bố RIASEC</h3>
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie data={RIASEC_DATA} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={85} innerRadius={45} paddingAngle={3}>
                                    {RIASEC_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {RIASEC_DATA.map(r => (
                                <span key={r.type} className="flex items-center gap-1 text-[10px] text-gray-600 dark:text-gray-400">
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: r.color }}></span>
                                    {r.desc} ({r.count})
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Popular Majors */}
                    <motion.div variants={item} className="col-span-7 glass-card p-5">
                        <h3 className="text-sm font-bold text-gray-700 dark:text-white mb-3">🎓 Ngành phổ biến theo RIASEC</h3>
                        <ResponsiveContainer width="100%" height={230}>
                            <BarChart data={RIASEC_DATA} layout="vertical">
                                <XAxis type="number" hide />
                                <YAxis dataKey="desc" type="category" tick={{ fontSize: 11 }} width={80} />
                                <Tooltip />
                                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                                    {RIASEC_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </motion.div>
                </div>

                {/* Charts Row 2 */}
                <div className="grid grid-cols-12 gap-5">
                    {/* Engagement Comparison */}
                    <motion.div variants={item} className="col-span-7 glass-card p-5">
                        <h3 className="text-sm font-bold text-gray-700 dark:text-white mb-3">📊 So sánh Engagement: Minigame vs Normal</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <AreaChart data={ENGAGEMENT}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                                <YAxis tick={{ fontSize: 11 }} />
                                <Tooltip />
                                <Legend wrapperStyle={{ fontSize: '11px' }} />
                                <Area type="monotone" dataKey="minigame" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.15} strokeWidth={2} name="Minigame Players" />
                                <Area type="monotone" dataKey="normal" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.1} strokeWidth={2} name="Normal Leads" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </motion.div>

                    {/* Conversion Funnel */}
                    <motion.div variants={item} className="col-span-5 glass-card p-5">
                        <h3 className="text-sm font-bold text-gray-700 dark:text-white mb-3">🔽 Funnel Minigame → Nhập học</h3>
                        <div className="space-y-2 py-2">
                            {MINIGAME_FUNNEL.map((f, i) => {
                                const w = (f.count / MINIGAME_FUNNEL[0].count) * 100;
                                return (
                                    <div key={i} className="flex items-center gap-3">
                                        <span className="text-[11px] text-gray-600 dark:text-gray-400 w-24 text-right">{f.stage}</span>
                                        <div className="flex-1 h-7 bg-gray-100 dark:bg-slate-700 rounded-lg overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 0.8, delay: i * 0.15 }}
                                                className="h-full rounded-lg flex items-center justify-end pr-2" style={{ backgroundColor: f.color }}>
                                                <span className="text-white text-[10px] font-bold">{f.count}</span>
                                            </motion.div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>

                {/* Heatmap */}
                <motion.div variants={item} className="glass-card p-5">
                    <h3 className="text-sm font-bold text-gray-700 dark:text-white mb-3">⏰ Heatmap hoạt động Minigame theo giờ</h3>
                    <div className="grid mb-1" style={{ gridTemplateColumns: '28px repeat(18, 1fr)' }}>
                        <div></div>
                        {HOURS.map(h => <div key={h} className="text-[8px] text-gray-400 text-center">{h}</div>)}
                    </div>
                    {HEATMAP_DATA.map((row, di) => (
                        <div key={di} className="grid items-center gap-0.5 mb-0.5" style={{ gridTemplateColumns: '28px repeat(18, 1fr)' }}>
                            <div className="text-[9px] text-gray-500">{DAYS[di]}</div>
                            {row.slice(6, 24).map((val, hi) => {
                                const max = 90;
                                const intensity = val / max;
                                const bg = intensity < 0.2 ? '#dbeafe' : intensity < 0.4 ? '#93c5fd' : intensity < 0.6 ? '#60a5fa' : intensity < 0.8 ? '#3b82f6' : '#1d4ed8';
                                return <div key={hi} className="w-full aspect-square rounded-sm" style={{ backgroundColor: bg }} title={`${val}`} />;
                            })}
                        </div>
                    ))}
                    <div className="flex items-center gap-1 mt-2">
                        <span className="text-[10px] text-gray-500">Thấp</span>
                        {['#dbeafe', '#93c5fd', '#60a5fa', '#3b82f6', '#1d4ed8'].map(c => <div key={c} className="w-5 h-2.5 rounded-sm" style={{ backgroundColor: c }}></div>)}
                        <span className="text-[10px] text-gray-500">Cao</span>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}

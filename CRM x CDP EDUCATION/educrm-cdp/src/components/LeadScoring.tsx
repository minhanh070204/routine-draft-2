'use client';

import { motion } from 'framer-motion';
import { MOCK_LEADS } from '@/lib/mockData';
import { Brain, TrendingUp, AlertTriangle, Star, MessageCircle, Eye, Gamepad2, FileQuestion, Zap } from 'lucide-react';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.03 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

const SEG_CLS: Record<string, string> = { Loyal: 'seg-loyal', Promising: 'seg-promising', 'At Risk': 'seg-atrisk', Lost: 'seg-lost', New: 'seg-new' };

function ScoreBar({ score }: { score: number }) {
    const color = score >= 80 ? 'var(--green)' : score >= 60 ? 'var(--blue-500)' : score >= 40 ? 'var(--amber)' : 'var(--red)';
    return <div className="flex items-center gap-2 w-32"><div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-light)' }}><motion.div initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ duration: 0.7 }} className="h-full rounded-full" style={{ backgroundColor: color }} /></div><span className="text-xs font-bold w-7 text-right" style={{ color }}>{score}</span></div>;
}

function Breakdown({ lead }: { lead: typeof MOCK_LEADS[0] }) {
    const f = [
        { l: 'Quiz', s: lead.quizCompleted ? 20 : 0, max: 20, icon: <FileQuestion size={11} /> },
        { l: 'Engage', s: Math.min(25, Math.round((lead.rfm?.engagement || 0) / 4)), max: 25, icon: <Zap size={11} /> },
        { l: 'Chat', s: Math.min(20, (lead.rfm?.frequency || 0)), max: 20, icon: <MessageCircle size={11} /> },
        { l: 'Visit', s: Math.max(0, Math.min(15, Math.round(15 - (lead.rfm?.recency || 0) / 7))), max: 15, icon: <Eye size={11} /> },
        { l: 'Mini', s: lead.minigamePlayed ? 20 : 0, max: 20, icon: <Gamepad2 size={11} /> },
    ];
    return <div className="space-y-1">{f.map(x => (<div key={x.l} className="flex items-center gap-1.5"><span className="w-4" style={{ color: 'var(--text-3)' }}>{x.icon}</span><span className="text-[10px] w-12" style={{ color: 'var(--text-3)' }}>{x.l}</span><div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-light)' }}><motion.div initial={{ width: 0 }} animate={{ width: `${(x.s / x.max) * 100}%` }} transition={{ duration: 0.5 }} className="h-full rounded-full" style={{ background: 'var(--blue-500)' }} /></div><span className="text-[9px] font-medium w-8" style={{ color: 'var(--text-2)' }}>{x.s}/{x.max}</span></div>))}</div>;
}

export default function LeadScoring() {
    const sorted = [...MOCK_LEADS].sort((a, b) => (b.leadScore || 0) - (a.leadScore || 0));
    const avg = Math.round(sorted.reduce((a, l) => a + (l.leadScore || 0), 0) / sorted.length);
    const high = sorted.filter(l => (l.leadScore || 0) >= 80).length;
    const low = sorted.filter(l => (l.leadScore || 0) < 40).length;

    return (
        <div className="p-6 overflow-auto" style={{ background: 'var(--bg)' }}>
            <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-5 max-w-[1400px]">
                <div className="grid grid-cols-4 gap-4">
                    {[{ icon: <Brain size={18} />, l: 'Lead Score TB', v: avg }, { icon: <Star size={18} />, l: 'Score ≥ 80', v: high }, { icon: <AlertTriangle size={18} />, l: 'Score < 40', v: low }, { icon: <TrendingUp size={18} />, l: 'Tổng leads', v: sorted.length }].map((k, i) => (
                        <motion.div key={i} variants={fadeUp} className="kpi"><div style={{ color: 'var(--blue-500)' }} className="mb-2">{k.icon}</div><div className="t-kpi">{k.v}</div><div className="t-cap mt-0.5">{k.l}</div></motion.div>
                    ))}
                </div>
                <motion.div variants={fadeUp} className="card p-0 overflow-hidden">
                    <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border)' }}><h3 className="t-h2">AI Lead Scoring — Bảng xếp hạng</h3><span className="t-cap">Quiz · Engagement · Chat · Visits · Minigame</span></div>
                    <div>
                        {sorted.map((lead, i) => (
                            <motion.div key={lead.id} variants={fadeUp} className="flex items-center gap-4 px-5 py-3 hover:bg-black/[0.015] transition-colors" style={{ borderBottom: '1px solid var(--border-light)' }}>
                                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${i < 3 ? 'text-white' : ''}`} style={i < 3 ? { background: 'var(--blue-600)' } : { background: 'var(--border-light)', color: 'var(--text-2)' }}>{i + 1}</div>
                                <div className="flex items-center gap-2.5 w-44 min-w-0"><div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0" style={{ backgroundColor: lead.avatarColor }}>{lead.initials}</div><div className="min-w-0"><div className="text-[12px] font-semibold truncate" style={{ color: 'var(--text-1)' }}>{lead.name}</div><div className="t-cap">{lead.id} · {lead.school}</div></div></div>
                                <div className="flex-1"><Breakdown lead={lead} /></div>
                                <ScoreBar score={lead.leadScore || 0} />
                                <span className={`badge ${SEG_CLS[lead.segment || 'New']}`}>{lead.segment}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Search, Gift, MessageCircle, Eye, Inbox, CheckCircle, FileText, Zap } from 'lucide-react';
import { MOCK_LEADS, Lead, RFMSegment } from '@/lib/mockData';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

const SEG_CLS: Record<RFMSegment, string> = { Loyal: 'seg-loyal', Promising: 'seg-promising', 'At Risk': 'seg-atrisk', Lost: 'seg-lost', New: 'seg-new' };

function StudentCard({ lead, onClick }: { lead: Lead; onClick: () => void }) {
    const ch = [{ name: 'Facebook', value: lead.channelBreakdown?.facebook || 33, color: '#3b82f6' }, { name: 'Zalo', value: lead.channelBreakdown?.zalo || 33, color: '#60a5fa' }, { name: 'MiniApp', value: lead.channelBreakdown?.miniapp || 34, color: '#93c5fd' }];
    return (
        <motion.div variants={fadeUp} whileHover={{ y: -2 }} onClick={onClick} className="card cursor-pointer" style={{ transition: 'transform 0.15s, box-shadow 0.15s' }}>
            <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0" style={{ backgroundColor: lead.avatarColor }}>{lead.initials}</div>
                <div className="flex-1 min-w-0"><div className="t-h3 truncate">{lead.name}</div><div className="t-cap">{lead.id} · {lead.school}</div><div className="t-cap">{lead.phone}</div></div>
                <span className={`badge ${SEG_CLS[lead.segment || 'New']}`}>{lead.segment}</span>
            </div>
            <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 flex-shrink-0"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={ch} dataKey="value" cx="50%" cy="50%" outerRadius={26} innerRadius={14} strokeWidth={0}>{ch.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie></PieChart></ResponsiveContainer></div>
                <div className="space-y-0.5">{ch.map(c => (<div key={c.name} className="flex items-center gap-1.5 t-cap"><span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: c.color }} />{c.name} {c.value}%</div>))}</div>
            </div>
            <div className="mb-3"><div className="t-label mb-2">Phân nhóm RFM</div><div className="grid grid-cols-3 gap-2">{[{ label: 'Ngày (R)', value: lead.rfm?.recency ?? 0 }, { label: 'Lần (F)', value: lead.rfm?.frequency ?? 0 }, { label: 'Điểm (E)', value: lead.rfm?.engagement ?? 0 }].map(m => (<div key={m.label} className="rounded-lg p-2 text-center" style={{ background: 'var(--border-light)' }}><div className="text-base font-bold" style={{ color: 'var(--text-1)' }}>{m.value}</div><div className="text-[9px]" style={{ color: 'var(--text-3)' }}>{m.label}</div></div>))}</div></div>
            <div className="mb-3"><div className="t-label mb-2">Lịch sử tương tác</div><div className="grid grid-cols-3 gap-2 text-center">{[{ icon: <Gift size={12} />, label: 'Voucher', val: Math.floor(Math.random() * 5) + 1 }, { icon: <MessageCircle size={12} />, label: 'Chat FB', val: lead.rfm?.frequency ?? 0 }, { icon: <Eye size={12} />, label: 'Kênh', val: Math.floor(Math.random() * 3) + 1 }].map(h => (<div key={h.label}><div className="flex justify-center mb-0.5" style={{ color: 'var(--blue-500)' }}>{h.icon}</div><div className="text-sm font-bold" style={{ color: 'var(--text-1)' }}>{h.val}</div><div className="text-[9px]" style={{ color: 'var(--text-3)' }}>{h.label}</div></div>))}</div></div>
            <div className="flex items-center gap-2 pt-2" style={{ borderTop: '1px solid var(--border-light)' }}><span className={`badge ${lead.temperature === 'Nóng' ? 'badge-hot' : lead.temperature === 'Ấm' ? 'badge-warm' : 'badge-cold'}`}>{lead.temperature} · {lead.daysAgo}d</span></div>
        </motion.div>
    );
}

function DetailModal({ lead, onClose }: { lead: Lead; onClose: () => void }) {
    const [tab, setTab] = useState<'overview' | 'activities' | 'quiz' | 'engagement' | 'notes'>('overview');
    return (
        <div className="modal-overlay" onClick={onClose}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card w-[560px] max-h-[85vh] overflow-auto p-0 shadow-2xl" onClick={e => e.stopPropagation()}>
                <div className="p-5" style={{ background: 'linear-gradient(135deg,#1d4ed8,#3b82f6)', borderRadius: '12px 12px 0 0', color: '#fff' }}>
                    <div className="flex items-center gap-4"><div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg" style={{ backgroundColor: lead.avatarColor }}>{lead.initials}</div><div><h2 className="text-base font-bold">{lead.name}</h2><div className="text-sm text-blue-100">{lead.id} · {lead.phone}</div><div className="text-sm text-blue-200">{lead.school} · {lead.major}</div></div></div>
                </div>
                <div className="flex gap-0.5 px-4 pt-2" style={{ borderBottom: '1px solid var(--border)' }}>{(['overview', 'activities', 'quiz', 'engagement', 'notes'] as const).map(t => (<button key={t} onClick={() => setTab(t)} className={`px-3 py-2 text-[12px] font-medium rounded-t-lg transition-all ${tab === t ? 'border-b-2' : ''}`} style={tab === t ? { color: 'var(--blue-600)', borderColor: 'var(--blue-600)' } : { color: 'var(--text-3)' }}>{t === 'overview' ? 'Tổng quan' : t === 'activities' ? 'Hoạt động' : t === 'quiz' ? 'Quiz' : t === 'engagement' ? 'Engagement' : 'Ghi chú'}</button>))}</div>
                <div className="p-5">
                    {tab === 'overview' && <div className="grid grid-cols-2 gap-3">{[{ l: 'Nguồn', v: lead.source }, { l: 'Nhiệt độ', v: lead.temperature }, { l: 'Sale', v: lead.assignedSales }, { l: 'Score', v: `${lead.leadScore ?? 0}/100` }, { l: 'RIASEC', v: lead.riasec || 'Chưa test' }, { l: 'Phân nhóm', v: lead.segment || 'New' }].map(f => (<div key={f.l} className="rounded-lg p-3" style={{ background: 'var(--border-light)' }}><div className="t-cap">{f.l}</div><div className="t-h3 mt-0.5">{f.v}</div></div>))}</div>}
                    {tab === 'activities' && <div className="space-y-2">{(lead.activities || []).length === 0 ? <div className="empty-state"><Inbox size={32} style={{ color: 'var(--text-3)', opacity: 0.4 }} /><div className="t-h3 mt-2" style={{ color: 'var(--text-3)' }}>Chưa có hoạt động</div></div> : (lead.activities || []).map((a, i) => (<div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--border-light)' }}><MessageCircle size={16} style={{ color: 'var(--blue-500)' }} /><div className="flex-1"><div className="t-body">{a.description}</div><div className="t-cap">{a.date} · {a.channel}</div></div></div>))}</div>}
                    {tab === 'quiz' && <div className="text-center py-8">{lead.quizCompleted ? <><CheckCircle size={48} style={{ color: 'var(--blue-500)' }} className="mx-auto mb-3" /><div className="t-h2 mb-1">Đã hoàn thành Quiz</div><div className="t-body">Kết quả: <b style={{ color: 'var(--blue-600)' }}>{lead.riasec}</b></div></> : <><FileText size={48} style={{ color: 'var(--text-3)', opacity: 0.4 }} className="mx-auto mb-3" /><div className="t-h2 mb-1">Chưa làm quiz</div></>}</div>}
                    {tab === 'engagement' && <div className="space-y-3">{[{ l: 'Engagement', v: lead.rfm?.engagement ?? 0, max: 100 }, { l: 'Recency', v: lead.rfm?.recency ?? 0, max: 100 }, { l: 'Frequency', v: lead.rfm?.frequency ?? 0, max: 30 }, { l: 'Lead Score', v: lead.leadScore ?? 0, max: 100 }].map(m => (<div key={m.l}><div className="flex justify-between mb-1"><span className="t-cap">{m.l}</span><span className="text-[11px] font-bold" style={{ color: 'var(--blue-600)' }}>{m.v}/{m.max}</span></div><div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-light)' }}><motion.div initial={{ width: 0 }} animate={{ width: `${(m.v / m.max) * 100}%` }} transition={{ duration: 0.6 }} className="h-full rounded-full" style={{ background: 'var(--blue-500)' }} /></div></div>))}</div>}
                    {tab === 'notes' && <div className="space-y-3">{(lead.notes || ['Liên hệ lần đầu qua Zalo']).map((n, i) => (<div key={i} className="p-3 rounded-lg border-l-4 t-body" style={{ background: 'var(--border-light)', borderColor: 'var(--blue-500)' }}>{n}</div>))}<textarea placeholder="Thêm ghi chú..." rows={3} className="w-full p-3 text-sm rounded-lg border resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }} /></div>}
                </div>
            </motion.div>
        </div>
    );
}

export default function Profile360() {
    const [search, setSearch] = useState(''); const [stage, setStage] = useState('all'); const [selected, setSelected] = useState<Lead | null>(null);
    const list = MOCK_LEADS.filter(l => { const q = search.toLowerCase(); return (!q || l.name.toLowerCase().includes(q) || l.id.toLowerCase().includes(q)) && (stage === 'all' || l.stage === stage); });
    return (
        <div className="p-6 overflow-auto" style={{ background: 'var(--bg)' }}>
            <div className="flex items-center gap-3 mb-5"><div className="relative flex-1 max-w-sm"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-3)' }} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm học sinh..." className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }} /></div><select value={stage} onChange={e => setStage(e.target.value)} className="px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }}><option value="all">Tất cả</option>{['lead-moi', 'quan-tam', 'dang-tu-van', 'dang-ky', 'nhap-hoc'].map(s => <option key={s} value={s}>{s}</option>)}</select></div>
            <motion.div variants={stagger} initial="hidden" animate="visible" className="grid grid-cols-3 gap-5">{list.map(l => <StudentCard key={l.id} lead={l} onClick={() => setSelected(l)} />)}</motion.div>
            {list.length === 0 && <div className="empty-state mt-12"><Search size={32} style={{ color: 'var(--text-3)', opacity: 0.4 }} /><div className="t-h3 mt-2" style={{ color: 'var(--text-3)' }}>Không tìm thấy</div></div>}
            <AnimatePresence>{selected && <DetailModal lead={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
        </div>
    );
}

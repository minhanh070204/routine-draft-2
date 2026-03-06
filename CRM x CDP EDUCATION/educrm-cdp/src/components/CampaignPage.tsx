'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Send, DollarSign, Eye, MousePointer, CheckCircle, Clock, Circle, Facebook, MessageSquare, Smartphone, Mail, MessageCircle, Calendar } from 'lucide-react';
import { CAMPAIGNS } from '@/lib/mockData';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

const STATUS: Record<string, { cls: string; label: string }> = {
    active: { cls: 'badge-green', label: 'Đang chạy' }, completed: { cls: 'badge-blue', label: 'Hoàn thành' }, draft: { cls: 'badge-gray', label: 'Nháp' },
};
const CH_ICON: Record<string, React.ReactNode> = { Facebook: <Facebook size={16} />, Zalo: <MessageCircle size={16} />, MiniApp: <Smartphone size={16} />, Email: <Mail size={16} />, SMS: <MessageSquare size={16} /> };

export default function CampaignPage() {
    const [showCreate, setShowCreate] = useState(false);
    const [campaigns, setCampaigns] = useState(CAMPAIGNS);
    const [form, setForm] = useState({ name: '', channel: 'Facebook', segment: 'all', budget: '' });
    const totalBudget = campaigns.reduce((a, c) => a + c.budget, 0);
    const totalLeads = campaigns.reduce((a, c) => a + c.leads, 0);
    const totalConv = campaigns.reduce((a, c) => a + c.conversions, 0);

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        setCampaigns(p => [{ id: Date.now(), name: form.name, status: 'draft', channel: form.channel, budget: Number(form.budget), spent: 0, leads: 0, conversions: 0, startDate: '6/3/2026', endDate: '6/4/2026' }, ...p]);
        setShowCreate(false); setForm({ name: '', channel: 'Facebook', segment: 'all', budget: '' });
    };

    return (
        <div className="p-6 overflow-auto" style={{ background: 'var(--bg)' }}>
            <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-5 max-w-[1400px]">
                <div className="grid grid-cols-4 gap-4">
                    {[{ icon: <Send size={18} />, l: 'Chiến dịch', v: campaigns.length }, { icon: <DollarSign size={18} />, l: 'Ngân sách', v: `${(totalBudget / 1e6).toFixed(0)}M₫` }, { icon: <Eye size={18} />, l: 'Leads sinh ra', v: totalLeads }, { icon: <MousePointer size={18} />, l: 'Conversions', v: totalConv }].map((k, i) => (
                        <motion.div key={i} variants={fadeUp} className="kpi"><div style={{ color: 'var(--blue-500)' }} className="mb-2">{k.icon}</div><div className="t-kpi">{k.v}</div><div className="t-cap mt-0.5">{k.l}</div></motion.div>
                    ))}
                </div>
                <motion.div variants={fadeUp} className="flex items-center justify-between"><h3 className="t-h2">Danh sách chiến dịch</h3><button onClick={() => setShowCreate(true)} className="btn-p"><Plus size={14} /> Tạo chiến dịch</button></motion.div>
                <div className="space-y-3">
                    {campaigns.map((c, i) => {
                        const st = STATUS[c.status] || STATUS.draft;
                        const pct = c.budget > 0 ? Math.round((c.spent / c.budget) * 100) : 0;
                        return (
                            <motion.div key={c.id} variants={fadeUp} className="card flex items-center gap-5">
                                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--border-light)', color: 'var(--blue-500)' }}>{CH_ICON[c.channel] || <Send size={16} />}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1"><span className="t-h3 truncate">{c.name}</span><span className={`badge ${st.cls}`}>{st.label}</span></div>
                                    <div className="flex items-center gap-3 t-cap"><Calendar size={10} /> {c.startDate} → {c.endDate} · {c.channel}</div>
                                </div>
                                <div className="text-center px-3"><div className="text-lg font-bold" style={{ color: 'var(--text-1)' }}>{c.leads}</div><div className="t-cap">Leads</div></div>
                                <div className="text-center px-3"><div className="text-lg font-bold" style={{ color: 'var(--green)' }}>{c.conversions}</div><div className="t-cap">Conv.</div></div>
                                <div className="w-28 flex-shrink-0"><div className="flex justify-between t-cap mb-1"><span>Ngân sách</span><span className="font-semibold">{pct}%</span></div><div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-light)' }}><div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'var(--blue-500)' }} /></div></div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
            {showCreate && (
                <div className="modal-overlay" onClick={() => setShowCreate(false)}>
                    <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card w-[440px] p-0 shadow-2xl" onClick={e => e.stopPropagation()}>
                        <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}><h2 className="t-h2">Tạo chiến dịch</h2></div>
                        <form onSubmit={handleCreate} className="p-6 space-y-4">
                            <div><label className="t-label block mb-1">Tên *</label><input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }} /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="t-label block mb-1">Kênh</label><select value={form.channel} onChange={e => setForm(f => ({ ...f, channel: e.target.value }))} className="w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }}>{['Facebook', 'Zalo', 'MiniApp', 'Email', 'SMS'].map(c => <option key={c}>{c}</option>)}</select></div>
                                <div><label className="t-label block mb-1">Ngân sách</label><input type="number" value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} className="w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }} /></div>
                            </div>
                            <div className="flex gap-3 pt-1"><button type="button" onClick={() => setShowCreate(false)} className="btn-s flex-1 justify-center">Hủy</button><button type="submit" className="btn-p flex-1 justify-center">Tạo</button></div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
}

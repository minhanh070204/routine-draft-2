'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    DndContext, DragEndEvent, DragOverEvent, DragStartEvent,
    PointerSensor, useSensor, useSensors, closestCorners, DragOverlay,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
    MessageCircle, Star, Gamepad2, ChevronRight, Plus, Flame, Snowflake, Thermometer,
    Facebook, Globe, MessageSquare, Smartphone, Calendar, Clock,
    Search, X, SlidersHorizontal, RefreshCw, Users, CheckCircle, TrendingUp, Inbox
} from 'lucide-react';
import { Lead, LeadTemperature, LeadSource, PipelineStage, MOCK_LEADS, PIPELINE_STAGES, AVATAR_COLORS } from '@/lib/mockData';

const TEMP_CLS: Record<LeadTemperature, string> = { Nóng: 'badge-hot', Ấm: 'badge-warm', Lạnh: 'badge-cold' };
const SRC_CLS: Record<LeadSource, string> = { Facebook: 'badge-blue', Website: 'badge-green', Zalo: 'badge-blue', MiniApp: 'badge-blue', Event: 'badge-gray', Quiz: 'badge-blue' };
const STAGE_ORDER: PipelineStage[] = ['lead-moi', 'quan-tam', 'dang-tu-van', 'dang-ky', 'nhap-hoc'];

function LeadCard({ lead, overlay, onMove, idx = 0 }: { lead: Lead; overlay?: boolean; onMove?: () => void; idx?: number }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: lead.id });
    const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0 : 1 };

    const card = (
        <div className={`lead-card ${overlay ? 'shadow-xl rotate-1 scale-[1.03]' : 'anim-card'}`}
            style={!overlay ? { animationDelay: `${idx * 40}ms` } : undefined}>
            <div className="flex items-start gap-2 mb-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0"
                    style={{ backgroundColor: lead.avatarColor }}>{lead.initials}</div>
                <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-semibold truncate" style={{ color: 'var(--text-1)' }}>{lead.name}</div>
                    <div className="text-[10px]" style={{ color: 'var(--text-3)' }}>{lead.assignedSales}</div>
                </div>
                <span className={`badge ${TEMP_CLS[lead.temperature]}`}>
                    {lead.temperature === 'Nóng' ? <Flame size={8} /> : lead.temperature === 'Lạnh' ? <Snowflake size={8} /> : <Thermometer size={8} />}
                    {lead.temperature}
                </span>
            </div>
            <div className="flex flex-wrap gap-1 mb-2">
                <span className={`badge ${SRC_CLS[lead.source]}`}>{lead.source}</span>
                <span className="badge badge-gray truncate max-w-[90px]">{lead.tags[0]}</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] mb-2" style={{ color: 'var(--text-3)' }}>
                <span className="flex items-center gap-0.5"><Calendar size={9} />{lead.createdDate}</span>
                <span className="flex items-center gap-0.5"><Clock size={9} /><b style={{ color: 'var(--text-2)' }}>{lead.daysAgo}d</b></span>
                <span className="ml-auto">{lead.id}</span>
            </div>
            <div className="flex items-center gap-0.5 pt-2" style={{ borderTop: '1px solid var(--border-light)' }}>
                {[
                    { icon: <MessageCircle size={10} />, label: 'Chat' },
                    { icon: <Star size={10} />, label: 'Quiz' },
                    { icon: <Gamepad2 size={10} />, label: 'Game' },
                ].map(a => (
                    <button key={a.label} className="flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] rounded-md hover:bg-black/[0.04]" style={{ color: 'var(--text-3)' }}>
                        {a.icon}{a.label}
                    </button>
                ))}
                <button onPointerDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); onMove?.(); }}
                    className="flex items-center gap-0.5 px-2 py-0.5 ml-auto text-[11px] font-semibold rounded-md transition-colors"
                    style={{ color: 'var(--blue-600)', border: '1px solid var(--blue-100)' }}>
                    <ChevronRight size={10} /> Tiến
                </button>
            </div>
        </div>
    );
    if (overlay) return card;
    return <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">{card}</div>;
}

function Column({ stageId, label, color, leads, onMove }: {
    stageId: PipelineStage; label: string; color: string; leads: Lead[];
    onMove: (id: string, to: PipelineStage) => void;
}) {
    const next = STAGE_ORDER[STAGE_ORDER.indexOf(stageId) + 1] as PipelineStage | undefined;
    return (
        <div className="flex-shrink-0 w-[260px] flex flex-col">
            <div className="flex items-center gap-2 mb-3 px-1">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                <span className="t-h3">{label}</span>
                <span className="badge badge-gray">{leads.length}</span>
                <button className="ml-auto w-6 h-6 flex items-center justify-center rounded-md hover:bg-black/[0.04]" style={{ color: 'var(--text-3)' }}><Plus size={13} /></button>
            </div>
            <SortableContext items={leads.map(l => l.id)} strategy={verticalListSortingStrategy}>
                <div className="flex-1 min-h-[100px] rounded-xl p-1.5" style={{ background: 'var(--border-light)' }}>
                    {leads.length === 0 ? (
                        <div className="empty-state py-10">
                            <Inbox size={32} style={{ color: 'var(--text-3)', opacity: 0.4 }} />
                            <div className="t-h3 mt-2" style={{ color: 'var(--text-3)' }}>Không có lead</div>
                            <div className="t-cap">Kéo thả lead vào đây</div>
                        </div>
                    ) : leads.map((l, i) => (
                        <LeadCard key={l.id} lead={l} idx={i} onMove={() => next && onMove(l.id, next)} />
                    ))}
                </div>
            </SortableContext>
        </div>
    );
}

export default function CRMPipeline() {
    const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [search, setSearch] = useState('');
    const [filterTemp, setFilterTemp] = useState<LeadTemperature | 'all'>('all');
    const [showFilter, setShowFilter] = useState(false);
    const [toast, setToast] = useState('');
    const [showAdd, setShowAdd] = useState(false);

    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
    const active = activeId ? leads.find(l => l.id === activeId) : null;
    const hot = leads.filter(l => l.temperature === 'Nóng').length;
    const enrolled = leads.filter(l => l.stage === 'nhap-hoc').length;
    const conv = leads.length > 0 ? Math.round((enrolled / leads.length) * 100) : 0;

    const filtered = leads.filter(l => {
        const q = search.toLowerCase();
        return (!q || l.name.toLowerCase().includes(q) || l.id.toLowerCase().includes(q)) && (filterTemp === 'all' || l.temperature === filterTemp);
    });

    const moveNext = (id: string, to: PipelineStage) => {
        setLeads(p => p.map(l => l.id === id ? { ...l, stage: to } : l));
        setToast('Lead đã chuyển giai đoạn');
        setTimeout(() => setToast(''), 2500);
    };

    const onDragStart = (e: DragStartEvent) => setActiveId(e.active.id as string);
    const onDragOver = (e: DragOverEvent) => {
        const { active: a, over } = e; if (!over) return;
        const lead = leads.find(l => l.id === a.id); if (!lead) return;
        const stages = PIPELINE_STAGES.map(s => s.id);
        const newStage = stages.includes(over.id as PipelineStage) ? over.id as PipelineStage : leads.find(l => l.id === over.id)?.stage;
        if (newStage && lead.stage !== newStage) setLeads(p => p.map(l => l.id === a.id ? { ...l, stage: newStage } : l));
    };
    const onDragEnd = () => setActiveId(null);

    const [form, setForm] = useState({ name: '', major: '', source: 'Facebook' as LeadSource, temp: 'Ấm' as LeadTemperature });
    const addLead = (e: React.FormEvent) => {
        e.preventDefault();
        const init = form.name.split(' ').pop()?.charAt(0).toUpperCase() || 'N';
        const newLead: Lead = {
            id: `ID${Math.floor(10000 + Math.random() * 90000)}`, name: form.name, initials: init,
            avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
            phone: '', school: '', assignedSales: 'Sale 1', temperature: form.temp, source: form.source,
            major: form.major, tags: [form.major], stage: 'lead-moi',
            createdDate: new Date().toLocaleDateString('vi'), daysAgo: 0, lastActivity: '',
            rfm: { recency: 1, frequency: 1, engagement: 50 },
            channelBreakdown: { facebook: 33, zalo: 33, miniapp: 34 }, segment: 'New', leadScore: 50,
        };
        setLeads(p => [newLead, ...p]); setShowAdd(false);
        setToast('Lead mới đã tạo'); setTimeout(() => setToast(''), 2500);
        setForm({ name: '', major: '', source: 'Facebook', temp: 'Ấm' });
    };

    return (
        <div className="flex-1 flex flex-col overflow-hidden" style={{ background: 'var(--bg)' }}>
            {/* KPI bar */}
            <div className="px-6 py-3 flex items-center gap-4 flex-wrap" style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
                {[
                    { icon: <Users size={16} />, l: 'Tổng lead', v: leads.length },
                    { icon: <Flame size={16} />, l: 'Lead nóng', v: hot },
                    { icon: <CheckCircle size={16} />, l: 'Nhập học', v: enrolled },
                    { icon: <TrendingUp size={16} />, l: 'Chuyển đổi', v: `${conv}%` },
                ].map((k, i) => (
                    <div key={i} className="kpi flex items-center gap-2.5 px-3 py-2">
                        <span style={{ color: 'var(--blue-500)' }}>{k.icon}</span>
                        <div>
                            <div className="text-[10px]" style={{ color: 'var(--text-3)' }}>{k.l}</div>
                            <div className="text-lg font-extrabold" style={{ color: 'var(--text-1)' }}>{k.v}</div>
                        </div>
                    </div>
                ))}
                <div className="ml-auto flex items-center gap-2">
                    <div className="relative">
                        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-3)' }} />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm lead..."
                            className="pl-8 pr-3 py-1.5 text-[12px] rounded-lg w-[140px] focus:w-[180px] transition-all border focus:outline-none focus:ring-2 focus:ring-blue-500"
                            style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }} />
                        {search && <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-3)' }}><X size={11} /></button>}
                    </div>
                    <div className="relative">
                        <button onClick={() => setShowFilter(p => !p)} className="btn-s text-[12px] py-1.5"><SlidersHorizontal size={13} /> Lọc</button>
                        {showFilter && (
                            <><div className="fixed inset-0 z-20" onClick={() => setShowFilter(false)} />
                                <div className="absolute right-0 top-10 z-30 w-48 card p-3 shadow-lg" style={{ animation: 'scaleIn 0.15s ease' }}>
                                    <div className="t-label mb-2">Nhiệt độ</div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {(['all', 'Nóng', 'Ấm', 'Lạnh'] as const).map(t => (
                                            <button key={t} onClick={() => { setFilterTemp(t); setShowFilter(false); }}
                                                className={`px-2.5 py-0.5 rounded-md text-[11px] border transition-colors ${filterTemp === t ? 'bg-blue-600 text-white border-blue-600' : ''}`}
                                                style={filterTemp !== t ? { borderColor: 'var(--border)', color: 'var(--text-2)' } : undefined}>
                                                {t === 'all' ? 'Tất cả' : t}
                                            </button>
                                        ))}
                                    </div>
                                </div></>
                        )}
                    </div>
                    <button onClick={() => { setLeads(MOCK_LEADS); setSearch(''); setFilterTemp('all'); }} className="btn-s text-[12px] py-1.5 px-2.5"><RefreshCw size={13} /></button>
                    <button onClick={() => setShowAdd(true)} className="btn-p text-[12px] py-1.5"><Plus size={14} /> Thêm Lead</button>
                </div>
            </div>

            {/* Kanban */}
            <div className="flex-1 overflow-auto p-6">
                <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={onDragStart} onDragOver={onDragOver} onDragEnd={onDragEnd}>
                    <div className="flex gap-5 h-full" style={{ minWidth: 'max-content' }}>
                        {PIPELINE_STAGES.map(s => (
                            <Column key={s.id} stageId={s.id} label={s.label} color={s.color} leads={filtered.filter(l => l.stage === s.id)} onMove={moveNext} />
                        ))}
                    </div>
                    <DragOverlay dropAnimation={{ duration: 180, easing: 'ease' }}>{active ? <LeadCard lead={active} overlay /> : null}</DragOverlay>
                </DndContext>
            </div>

            {/* Add Modal */}
            <AnimatePresence>
                {showAdd && (
                    <div className="modal-overlay" onClick={() => setShowAdd(false)}>
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="card w-[440px] p-0 shadow-2xl" onClick={e => e.stopPropagation()}>
                            <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
                                <h2 className="t-h2">Thêm Lead mới</h2><p className="t-cap mt-0.5">Điền thông tin</p>
                            </div>
                            <form onSubmit={addLead} className="p-6 space-y-4">
                                <div><label className="t-label block mb-1">Họ và tên *</label><input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }} /></div>
                                <div><label className="t-label block mb-1">Ngành quan tâm *</label><select required value={form.major} onChange={e => setForm(f => ({ ...f, major: e.target.value }))} className="w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }}><option value="">Chọn ngành...</option>{['Công nghệ thông tin', 'Quản trị kinh doanh', 'Ngôn ngữ Anh', 'Kỹ thuật phần mềm', 'Marketing số'].map(m => <option key={m}>{m}</option>)}</select></div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="t-label block mb-1">Nguồn</label><select value={form.source} onChange={e => setForm(f => ({ ...f, source: e.target.value as LeadSource }))} className="w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }}>{(['Facebook', 'Zalo', 'MiniApp', 'Website', 'Event'] as LeadSource[]).map(s => <option key={s}>{s}</option>)}</select></div>
                                    <div><label className="t-label block mb-1">Nhiệt độ</label><select value={form.temp} onChange={e => setForm(f => ({ ...f, temp: e.target.value as LeadTemperature }))} className="w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }}>{(['Nóng', 'Ấm', 'Lạnh'] as LeadTemperature[]).map(t => <option key={t}>{t}</option>)}</select></div>
                                </div>
                                <div className="flex gap-3 pt-1"><button type="button" onClick={() => setShowAdd(false)} className="btn-s flex-1 justify-center">Hủy</button><button type="submit" className="btn-p flex-1 justify-center">Tạo Lead</button></div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {toast && <div className="anim-toast fixed bottom-6 right-6 z-[100] flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium text-white bg-blue-600"><CheckCircle size={15} /> {toast}</div>}
        </div>
    );
}

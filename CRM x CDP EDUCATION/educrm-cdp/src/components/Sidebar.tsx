'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, ChevronDown, BookOpen, BarChart3, Target,
    Settings, Star, TrendingUp, FileText, Megaphone,
    ChevronLeft, ChevronRight, Activity, LayoutDashboard, Search
} from 'lucide-react';

const NAV: { label: string; children: { label: string; href: string; icon: React.ReactNode }[] }[] = [
    {
        label: 'NHÓM GIÁO DỤC',
        children: [
            { label: 'Phễu học sinh', href: 'crm', icon: <BarChart3 size={16} strokeWidth={1.8} /> },
        ],
    },
    {
        label: 'E-LEARNING',
        children: [
            { label: 'Quiz định hướng', href: 'quiz', icon: <Star size={16} strokeWidth={1.8} /> },
        ],
    },
    {
        label: 'CDP PHÂN TÍCH',
        children: [
            { label: 'Hồ sơ 360°', href: 'profile360', icon: <Users size={16} strokeWidth={1.8} /> },
            { label: 'Báo cáo RFM', href: 'rfm', icon: <BarChart3 size={16} strokeWidth={1.8} /> },
            { label: 'MiniApp Analytics', href: 'miniapp-analytics', icon: <LayoutDashboard size={16} strokeWidth={1.8} /> },
            { label: 'Chiến dịch', href: 'campaigns', icon: <Megaphone size={16} strokeWidth={1.8} /> },
            { label: 'Thiết lập chiến dịch', href: 'setup-campaign', icon: <Target size={16} strokeWidth={1.8} /> },
            { label: 'Lead Scoring', href: 'lead-scoring', icon: <Activity size={16} strokeWidth={1.8} /> },
        ],
    },
    {
        label: 'HỌC TẬP',
        children: [
            { label: 'Khóa học', href: 'courses', icon: <BookOpen size={16} strokeWidth={1.8} /> },
        ],
    },
];

interface Props { activePage: string; onPageChange: (p: string) => void }

export default function Sidebar({ activePage, onPageChange }: Props) {
    const [collapsed, setCollapsed] = useState(false);
    const [openGroups, setOpenGroups] = useState<string[]>(NAV.map(g => g.label));
    const toggleGroup = (l: string) => setOpenGroups(p => p.includes(l) ? p.filter(x => x !== l) : [...p, l]);
    const w = collapsed ? 60 : 240;

    return (
        <motion.aside animate={{ width: w }} transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="h-screen flex flex-col flex-shrink-0 relative select-none"
            style={{ background: 'linear-gradient(180deg, #111c44 0%, #1b2559 100%)' }}>

            {/* Logo */}
            <div className={`flex items-center h-14 border-b border-white/[0.08] flex-shrink-0 ${collapsed ? 'justify-center' : 'px-5 gap-3'}`}>
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">C</span>
                </div>
                {!collapsed && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="text-white font-bold text-[14px] leading-none">CDP.vn</div>
                        <div className="text-white/40 text-[10px] tracking-wider mt-0.5">EDUCRM PLATFORM</div>
                    </motion.div>
                )}
            </div>

            {/* Collapse */}
            <button onClick={() => setCollapsed(c => !c)}
                className="absolute -right-3 top-5 z-20 w-6 h-6 bg-white/10 border border-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all">
                {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
            </button>

            {/* Search */}
            {!collapsed && (
                <div className="px-4 pt-3 pb-1">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.06]">
                        <Search size={14} className="text-white/30" />
                        <span className="text-white/30 text-[12px]">Tìm kiếm...</span>
                    </div>
                </div>
            )}

            {/* Nav */}
            <nav className="flex-1 overflow-y-auto py-2 px-2" style={{ scrollbarWidth: 'none' }}>
                {NAV.map(group => {
                    const isOpen = openGroups.includes(group.label);
                    return (
                        <div key={group.label} className="mb-1">
                            {!collapsed && (
                                <button onClick={() => toggleGroup(group.label)}
                                    className="w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-bold text-white/25 uppercase tracking-widest hover:text-white/40 transition-colors">
                                    <span>{group.label}</span>
                                    <motion.div animate={{ rotate: isOpen ? 0 : -90 }} transition={{ duration: 0.15 }}>
                                        <ChevronDown size={10} />
                                    </motion.div>
                                </button>
                            )}
                            <AnimatePresence initial={false}>
                                {(collapsed || isOpen) && (
                                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }} className="overflow-hidden space-y-0.5">
                                        {group.children.map(item => {
                                            const active = activePage === item.href;
                                            return (
                                                <div key={item.href} className="tip-wrap">
                                                    <button onClick={() => onPageChange(item.href)}
                                                        className={`sidebar-item ${active ? 'active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}>
                                                        <span className="flex-shrink-0 w-5 flex justify-center">{item.icon}</span>
                                                        {!collapsed && <span className="truncate">{item.label}</span>}
                                                    </button>
                                                    {collapsed && <div className="tip">{item.label}</div>}
                                                </div>
                                            );
                                        })}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}

                <div className="mt-2 pt-2 border-t border-white/[0.06]">
                    <div className="tip-wrap">
                        <button onClick={() => onPageChange('settings')}
                            className={`sidebar-item ${activePage === 'settings' ? 'active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}>
                            <span className="flex-shrink-0 w-5 flex justify-center"><Settings size={16} strokeWidth={1.8} /></span>
                            {!collapsed && <span>Cài đặt</span>}
                        </button>
                        {collapsed && <div className="tip">Cài đặt</div>}
                    </div>
                </div>
            </nav>

            {/* User */}
            <div className={`h-14 border-t border-white/[0.08] flex items-center flex-shrink-0 ${collapsed ? 'justify-center' : 'px-4 gap-3'}`}>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">A</span>
                </div>
                {!collapsed && (
                    <div>
                        <div className="text-white text-[13px] font-semibold leading-none">Admin</div>
                        <div className="text-white/35 text-[11px] mt-0.5">Quản trị viên</div>
                    </div>
                )}
            </div>
        </motion.aside>
    );
}

'use client';

import { motion } from 'framer-motion';
import { BookOpen, Users, BarChart3, GraduationCap, Monitor, Globe, Code, TrendingUp, Palette, Briefcase } from 'lucide-react';
import { COURSES } from '@/lib/mockData';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

const COURSE_ICONS: Record<string, React.ReactNode> = {
    'Công nghệ thông tin': <Monitor size={20} />,
    'Quản trị kinh doanh': <Briefcase size={20} />,
    'Ngôn ngữ Anh': <Globe size={20} />,
    'Kỹ thuật phần mềm': <Code size={20} />,
    'Marketing số': <TrendingUp size={20} />,
    'Thiết kế đồ họa': <Palette size={20} />,
};

export default function CoursesPage() {
    const totalSt = COURSES.reduce((a, c) => a + c.students, 0);
    const avgProg = Math.round(COURSES.reduce((a, c) => a + c.progress, 0) / COURSES.length);

    return (
        <div className="p-6 overflow-auto" style={{ background: 'var(--bg)' }}>
            <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-5 max-w-[1400px]">
                <div className="grid grid-cols-4 gap-4">
                    {[{ icon: <BookOpen size={18} />, l: 'Tổng khóa học', v: COURSES.length }, { icon: <Users size={18} />, l: 'Tổng sinh viên', v: totalSt }, { icon: <BarChart3 size={18} />, l: 'Tiến độ TB', v: `${avgProg}%` }, { icon: <GraduationCap size={18} />, l: 'Thời lượng', v: '4 năm' }].map((k, i) => (
                        <motion.div key={i} variants={fadeUp} className="kpi"><div style={{ color: 'var(--blue-500)' }} className="mb-2">{k.icon}</div><div className="t-kpi">{k.v}</div><div className="t-cap mt-0.5">{k.l}</div></motion.div>
                    ))}
                </div>
                <div className="grid grid-cols-3 gap-5">
                    {COURSES.map((c, i) => (
                        <motion.div key={c.id} variants={fadeUp} className="card cursor-pointer group" style={{ transition: 'box-shadow 0.2s, transform 0.2s' }}>
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--border-light)', color: 'var(--blue-500)' }}>
                                    {COURSE_ICONS[c.name] || <BookOpen size={20} />}
                                </div>
                                <span className="badge badge-blue">{c.modules} modules</span>
                            </div>
                            <h3 className="t-h3 mb-0.5 group-hover:text-blue-600 transition-colors">{c.name}</h3>
                            <p className="t-cap mb-4">{c.duration} · {c.students} sinh viên</p>
                            <div className="flex justify-between t-cap mb-1.5"><span>Tiến độ chung</span><span className="font-bold" style={{ color: 'var(--blue-600)' }}>{c.progress}%</span></div>
                            <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-light)' }}>
                                <motion.div initial={{ width: 0 }} animate={{ width: `${c.progress}%` }} transition={{ duration: 0.8, delay: i * 0.08 }} className="h-full rounded-full" style={{ background: 'var(--blue-500)' }} />
                            </div>
                            <div className="flex items-center mt-3 -space-x-1.5">
                                {['#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'].slice(0, Math.min(5, Math.ceil(c.students / 25))).map((cl, j) => (
                                    <div key={j} className="w-5 h-5 rounded-full border-2" style={{ backgroundColor: cl, borderColor: 'var(--surface)' }} />
                                ))}
                                <span className="ml-2 t-cap">+{c.students - 5}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

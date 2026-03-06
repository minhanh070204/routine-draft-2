'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, RotateCcw, GraduationCap, Briefcase, Sparkles, Compass } from 'lucide-react';
import { QUIZ_QUESTIONS, RIASECType } from '@/lib/mockData';

const RESULTS: Record<RIASECType, { title: string; desc: string; majors: string[]; careers: string[] }> = {
    Realistic: { title: 'Người Thực tế', desc: 'Bạn thích làm việc với máy móc, công cụ và hoạt động thể chất.', majors: ['Kỹ thuật phần mềm', 'Cơ khí', 'Xây dựng'], careers: ['Kỹ sư phần mềm', 'Kỹ sư cơ khí', 'Kiến trúc sư'] },
    Investigative: { title: 'Người Nghiên cứu', desc: 'Bạn yêu thích khám phá, phân tích và giải quyết vấn đề phức tạp.', majors: ['CNTT', 'Khoa học dữ liệu', 'Y học'], careers: ['Data Scientist', 'Nhà nghiên cứu', 'Bác sĩ'] },
    Artistic: { title: 'Người Nghệ thuật', desc: 'Bạn có tư duy sáng tạo, thích tự do thể hiện bản thân.', majors: ['Thiết kế đồ họa', 'Truyền thông', 'Marketing số'], careers: ['Designer', 'Content Creator', 'Marketer'] },
    Social: { title: 'Người Xã hội', desc: 'Bạn giỏi giao tiếp, yêu thích giúp đỡ và kết nối mọi người.', majors: ['Ngôn ngữ Anh', 'Giáo dục', 'Tâm lý học'], careers: ['Giáo viên', 'Tư vấn viên', 'HR Manager'] },
    Enterprising: { title: 'Người Doanh nhân', desc: 'Bạn có khả năng lãnh đạo, thuyết phục và quản lý xuất sắc.', majors: ['Quản trị kinh doanh', 'Marketing', 'Kinh tế'], careers: ['CEO', 'Sales Manager', 'Startup Founder'] },
    Conventional: { title: 'Người Quy ước', desc: 'Bạn cẩn thận, tổ chức tốt và thích làm việc theo quy trình.', majors: ['Kế toán', 'Tài chính ngân hàng', 'Luật'], careers: ['Kế toán trưởng', 'Chuyên viên tài chính', 'Luật sư'] },
};

export default function QuizPage() {
    const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
    const [q, setQ] = useState(0);
    const [answers, setAnswers] = useState<number[]>([]);
    const [result, setResult] = useState<RIASECType | null>(null);

    const answer = (idx: number) => {
        const next = [...answers, idx]; setAnswers(next);
        if (q < QUIZ_QUESTIONS.length - 1) setQ(i => i + 1);
        else {
            const c: Record<RIASECType, number> = { Realistic: 0, Investigative: 0, Artistic: 0, Social: 0, Enterprising: 0, Conventional: 0 };
            next.forEach((a, i) => c[QUIZ_QUESTIONS[i].map[a]]++);
            setResult(Object.entries(c).sort((a, b) => b[1] - a[1])[0][0] as RIASECType);
            setStep('result');
        }
    };
    const reset = () => { setStep('intro'); setQ(0); setAnswers([]); setResult(null); };
    const pct = step === 'quiz' ? ((q + 1) / QUIZ_QUESTIONS.length) * 100 : step === 'result' ? 100 : 0;

    return (
        <div className="p-6 overflow-auto" style={{ background: 'var(--bg)' }}>
            <div className="max-w-3xl mx-auto mb-6">
                <div className="flex justify-between mb-1.5"><span className="t-cap">{step === 'intro' ? 'Bắt đầu' : step === 'quiz' ? `Câu ${q + 1}/${QUIZ_QUESTIONS.length}` : 'Kết quả'}</span><span className="text-[11px] font-bold" style={{ color: 'var(--blue-600)' }}>{Math.round(pct)}%</span></div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-light)' }}>
                    <motion.div className="h-full rounded-full" style={{ background: 'var(--blue-500)' }} animate={{ width: `${pct}%` }} transition={{ duration: 0.4 }} />
                </div>
            </div>
            <AnimatePresence mode="wait">
                {step === 'intro' && (
                    <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-3xl mx-auto text-center py-16">
                        <Compass size={64} style={{ color: 'var(--blue-500)' }} className="mx-auto mb-6" />
                        <h2 className="t-h1 text-2xl mb-3">Quiz Định hướng Ngành học</h2>
                        <p className="t-body mb-8 max-w-md mx-auto">Dựa trên mô hình RIASEC quốc tế. 5 câu hỏi đơn giản giúp bạn khám phá ngành phù hợp nhất.</p>
                        <button onClick={() => setStep('quiz')} className="btn-p text-sm px-6 py-2.5 mx-auto">Bắt đầu làm quiz <ChevronRight size={16} /></button>
                    </motion.div>
                )}
                {step === 'quiz' && (
                    <motion.div key={`q-${q}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="max-w-3xl mx-auto">
                        <div className="card p-8">
                            <h3 className="t-h1 text-lg mb-6">{QUIZ_QUESTIONS[q].q}</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {QUIZ_QUESTIONS[q].options.map((opt, i) => (
                                    <button key={i} onClick={() => answer(i)} className="p-4 text-left rounded-xl border-2 transition-all hover:border-blue-400 hover:shadow-md text-sm font-medium"
                                        style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' }}>
                                        <span style={{ color: 'var(--blue-500)' }} className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>{opt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
                {step === 'result' && result && (
                    <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-3xl mx-auto space-y-5">
                        <div className="card p-8 text-center">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}>
                                <Compass size={64} style={{ color: 'var(--blue-500)' }} className="mx-auto mb-4" />
                            </motion.div>
                            <span className="badge badge-blue text-xs px-4 py-1 mb-3 inline-block">{result}</span>
                            <h2 className="t-h1 text-xl mb-2">{RESULTS[result].title}</h2>
                            <p className="t-body max-w-md mx-auto">{RESULTS[result].desc}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-5">
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="card">
                                <div className="flex items-center gap-2 mb-4"><GraduationCap size={16} style={{ color: 'var(--blue-500)' }} /><span className="t-h2">Ngành học phù hợp</span></div>
                                <div className="space-y-2">{RESULTS[result].majors.map((m, i) => (
                                    <motion.div key={m} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.1 }} className="flex items-center gap-2 p-2.5 rounded-lg text-sm font-medium" style={{ background: 'var(--blue-50)', color: 'var(--blue-600)' }}><Sparkles size={13} />{m}</motion.div>
                                ))}</div>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="card">
                                <div className="flex items-center gap-2 mb-4"><Briefcase size={16} style={{ color: 'var(--blue-500)' }} /><span className="t-h2">Nghề nghiệp tiềm năng</span></div>
                                <div className="space-y-2">{RESULTS[result].careers.map((c, i) => (
                                    <motion.div key={c} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.1 }} className="flex items-center gap-2 p-2.5 rounded-lg text-sm font-medium" style={{ background: 'var(--border-light)', color: 'var(--text-1)' }}><ChevronRight size={13} style={{ color: 'var(--blue-500)' }} />{c}</motion.div>
                                ))}</div>
                            </motion.div>
                        </div>
                        <div className="text-center pt-2"><button onClick={reset} className="btn-s mx-auto"><RotateCcw size={13} /> Làm lại</button></div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

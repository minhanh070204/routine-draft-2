'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building, Users, MapPin, Save, Bell, Lock, Globe, Shield, Key, Clock, Facebook, MessageCircle, Mail, BarChart3 } from 'lucide-react';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

export default function SettingsPage() {
    const [tab, setTab] = useState('org');
    const [saved, setSaved] = useState(false);
    const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
    const TABS = [{ id: 'org', label: 'Tổ chức', icon: <Building size={14} /> }, { id: 'users', label: 'Người dùng', icon: <Users size={14} /> }, { id: 'branches', label: 'Chi nhánh', icon: <MapPin size={14} /> }, { id: 'notifs', label: 'Thông báo', icon: <Bell size={14} /> }, { id: 'security', label: 'Bảo mật', icon: <Lock size={14} /> }, { id: 'integrations', label: 'Tích hợp', icon: <Globe size={14} /> }];
    const inputCls = "w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500";
    const inputStyle = { borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-1)' };

    return (
        <div className="p-6 overflow-auto" style={{ background: 'var(--bg)' }}>
            <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-4xl mx-auto space-y-5">
                <motion.div variants={fadeUp} className="flex gap-1 p-1 rounded-xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                    {TABS.map(t => (<button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[12px] font-medium transition-all ${tab === t.id ? 'text-white' : ''}`} style={tab === t.id ? { background: 'var(--blue-600)' } : { color: 'var(--text-3)' }}>{t.icon} {t.label}</button>))}
                </motion.div>

                {tab === 'org' && (
                    <motion.div variants={fadeUp} className="card space-y-5">
                        <h3 className="t-h2 flex items-center gap-2"><Building size={16} style={{ color: 'var(--blue-500)' }} /> Thông tin tổ chức</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {[{ l: 'Tên trường', v: 'Đại học Hoa Sen' }, { l: 'Mã trường', v: 'HSU' }, { l: 'Email', v: 'tuyensinh@hoasen.edu.vn' }, { l: 'SĐT', v: '028 7300 3456' }, { l: 'Website', v: 'https://hoasen.edu.vn' }, { l: 'Địa chỉ', v: '08 Nguyễn Văn Tráng, Q.1' }].map(f => (<div key={f.l}><label className="t-label block mb-1">{f.l}</label><input defaultValue={f.v} className={inputCls} style={inputStyle} /></div>))}
                        </div>
                        <div className="flex justify-end"><button onClick={save} className="btn-p"><Save size={14} /> Lưu thay đổi</button></div>
                    </motion.div>
                )}

                {tab === 'users' && (
                    <motion.div variants={fadeUp} className="card">
                        <h3 className="t-h2 flex items-center gap-2 mb-4"><Users size={16} style={{ color: 'var(--blue-500)' }} /> Quản lý người dùng</h3>
                        <div className="space-y-2">
                            {[{ n: 'Admin', e: 'admin@cdp.vn', r: 'Quản trị viên' }, { n: 'Sale 1 - Minh Anh', e: 'minhanh@cdp.vn', r: 'Tư vấn viên' }, { n: 'Sale 2 - Thanh Dung', e: 'thanhdung@cdp.vn', r: 'Tư vấn viên' }, { n: 'Sale 3 - Văn Giang', e: 'vangiang@cdp.vn', r: 'Tư vấn viên' }, { n: 'Sale 4 - Ngọc Phong', e: 'ngocphong@cdp.vn', r: 'Tư vấn viên' }, { n: 'Sale 5 - Hải Dung', e: 'haidung@cdp.vn', r: 'Tư vấn viên' }].map(u => (<div key={u.n} className="flex items-center gap-3 p-3 rounded-lg hover:bg-black/[0.02] transition-colors"><div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'var(--blue-50)', color: 'var(--blue-600)' }}>{u.n[0]}</div><div className="flex-1"><div className="t-h3">{u.n}</div><div className="t-cap">{u.e}</div></div><span className={`badge ${u.r === 'Quản trị viên' ? 'badge-blue' : 'badge-gray'}`}>{u.r}</span></div>))}
                        </div>
                    </motion.div>
                )}

                {tab === 'branches' && (
                    <motion.div variants={fadeUp} className="card">
                        <h3 className="t-h2 flex items-center gap-2 mb-4"><MapPin size={16} style={{ color: 'var(--blue-500)' }} /> Chi nhánh</h3>
                        <div className="grid grid-cols-3 gap-4">
                            {[{ n: 'Cơ sở 1 - Quận 1', a: '08 Nguyễn Văn Tráng', s: 450 }, { n: 'Cơ sở 2 - Quận 3', a: '93 Cao Thắng', s: 320 }, { n: 'Cơ sở 3 - Tân Bình', a: '12 Phạm Văn Hai', s: 180 }].map(b => (<div key={b.n} className="p-4 rounded-lg border hover:border-blue-300 transition-colors" style={{ borderColor: 'var(--border)' }}><Building size={20} style={{ color: 'var(--blue-500)' }} className="mb-2" /><div className="t-h3 mb-0.5">{b.n}</div><div className="t-cap mb-2">{b.a}</div><div className="text-[11px] font-semibold" style={{ color: 'var(--blue-600)' }}>{b.s} học sinh</div></div>))}
                        </div>
                    </motion.div>
                )}

                {tab === 'notifs' && (
                    <motion.div variants={fadeUp} className="card">
                        <h3 className="t-h2 flex items-center gap-2 mb-4"><Bell size={16} style={{ color: 'var(--blue-500)' }} /> Thông báo</h3>
                        <div className="space-y-3">
                            {[{ l: 'Thông báo lead mới', d: 'Nhận thông báo khi có lead mới', on: true }, { l: 'Nhắc follow-up', d: 'Nhắc khi lead không liên hệ > 3 ngày', on: true }, { l: 'Báo cáo tuần', d: 'Email tổng kết mỗi tuần', on: false }, { l: 'Cập nhật chiến dịch', d: 'Hiệu suất chiến dịch', on: true }].map(n => (<div key={n.l} className="flex items-center justify-between p-3 rounded-lg" style={{ border: '1px solid var(--border)' }}><div><div className="t-h3">{n.l}</div><div className="t-cap">{n.d}</div></div><button className="w-10 h-5 rounded-full relative transition-colors" style={{ background: n.on ? 'var(--blue-600)' : 'var(--border)' }}><div className="w-4 h-4 rounded-full bg-white shadow absolute top-0.5 transition-all" style={{ left: n.on ? '22px' : '2px' }} /></button></div>))}
                        </div>
                    </motion.div>
                )}

                {tab === 'security' && (
                    <motion.div variants={fadeUp} className="card">
                        <h3 className="t-h2 flex items-center gap-2 mb-4"><Lock size={16} style={{ color: 'var(--blue-500)' }} /> Bảo mật</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {[{ icon: <Shield size={20} />, n: 'Xác thực 2FA', d: 'Bảo vệ tài khoản', s: 'Đang bật' }, { icon: <Key size={20} />, n: 'Đổi mật khẩu', d: 'Thay đổi mật khẩu', s: 'Cập nhật' }, { icon: <Clock size={20} />, n: 'Lịch sử đăng nhập', d: 'Phiên gần đây', s: 'Xem' }, { icon: <Users size={20} />, n: 'Quản lý phiên', d: 'Đăng xuất thiết bị khác', s: 'Quản lý' }].map(it => (<div key={it.n} className="p-4 rounded-lg border hover:border-blue-300 transition-colors" style={{ borderColor: 'var(--border)' }}><div style={{ color: 'var(--blue-500)' }} className="mb-2">{it.icon}</div><div className="t-h3">{it.n}</div><div className="t-cap mb-2">{it.d}</div><span className="text-[10px] font-semibold" style={{ color: it.s === 'Đang bật' ? 'var(--green)' : 'var(--text-3)' }}>{it.s}</span></div>))}
                        </div>
                    </motion.div>
                )}

                {tab === 'integrations' && (
                    <motion.div variants={fadeUp} className="card">
                        <h3 className="t-h2 flex items-center gap-2 mb-4"><Globe size={16} style={{ color: 'var(--blue-500)' }} /> Tích hợp</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {[{ icon: <Facebook size={20} />, n: 'Facebook Ads', d: 'Đồng bộ leads', s: 'Đã kết nối' }, { icon: <MessageCircle size={20} />, n: 'Zalo OA', d: 'Gửi tin tự động', s: 'Đã kết nối' }, { icon: <Mail size={20} />, n: 'SendGrid', d: 'Email marketing', s: 'Chưa kết nối' }, { icon: <BarChart3 size={20} />, n: 'Google Analytics', d: 'Tracking website', s: 'Đã kết nối' }].map(it => (<div key={it.n} className="p-4 rounded-lg border hover:border-blue-300 transition-colors" style={{ borderColor: 'var(--border)' }}><div style={{ color: 'var(--blue-500)' }} className="mb-2">{it.icon}</div><div className="t-h3">{it.n}</div><div className="t-cap mb-2">{it.d}</div><span className="text-[10px] font-semibold" style={{ color: it.s.includes('Đã') ? 'var(--green)' : 'var(--text-3)' }}>{it.s}</span></div>))}
                        </div>
                    </motion.div>
                )}

                {saved && <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium text-white z-50" style={{ background: 'var(--blue-600)' }}><Save size={14} /> Đã lưu</motion.div>}
            </motion.div>
        </div>
    );
}

'use client';

import { Bell, Grid3X3, Search, MapPin, UserCheck, Users, ChevronDown, Moon, Sun } from 'lucide-react';

interface Props { currentPage: string; darkMode: boolean; onToggleDark: () => void }

const TITLES: Record<string, [string, string]> = {
    crm: ['Phễu học sinh', 'Quản lý toàn bộ hành trình xét tuyển'],
    profile360: ['Hồ sơ 360°', 'Phân tích hành vi và kênh tương tác từng học sinh'],
    rfm: ['Báo cáo RFM', 'Phân nhóm học sinh theo mô hình RFM'],
    quiz: ['Quiz Định hướng', 'Bài test định hướng ngành học RIASEC'],
    'miniapp-analytics': ['MiniApp Analytics', 'Phân tích hành vi từ MiniApp và quiz'],
    campaigns: ['Chiến dịch', 'Quản lý và đánh giá chiến dịch tuyển sinh'],
    'setup-campaign': ['Thiết lập chiến dịch', 'Cấu hình và khởi chạy chiến dịch mới'],
    'lead-scoring': ['Lead Scoring', 'Chấm điểm leads tự động'],
    courses: ['Khóa học', 'Quản lý chương trình đào tạo'],
    settings: ['Cài đặt', 'Quản lý tổ chức và cấu hình hệ thống'],
};

export default function TopBar({ currentPage, darkMode, onToggleDark }: Props) {
    const [title, sub] = TITLES[currentPage] || TITLES.crm;

    return (
        <header className="flex-shrink-0" style={{ borderBottom: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between px-6 h-10" style={{ borderBottom: '1px solid var(--border-light)' }}>
                <div className="flex items-center gap-1">
                    {[
                        { icon: <MapPin size={12} />, label: '3 chi nhánh', chevron: true },
                        { icon: <UserCheck size={12} />, label: 'Vai trò' },
                        { icon: <Users size={12} />, label: 'Thành viên' },
                    ].map((b, i) => (
                        <button key={i} className="flex items-center gap-1.5 text-[12px] px-2.5 py-1 rounded-md transition-colors hover:bg-black/[0.04]" style={{ color: 'var(--text-2)' }}>
                            {b.icon}<span>{b.label}</span>
                            {b.chevron && <ChevronDown size={10} style={{ color: 'var(--text-3)' }} />}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="relative">
                        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-3)' }} />
                        <input placeholder="Tìm kiếm học sinh, lead..."
                            className="pl-8 pr-3 py-1 text-[12px] rounded-md w-52 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            style={{ background: darkMode ? 'var(--gray-700)' : 'var(--gray-100)', color: 'var(--text-1)' }} />
                    </div>
                    <button onClick={onToggleDark} className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-black/[0.04]" style={{ color: 'var(--text-3)' }}>
                        {darkMode ? <Sun size={16} /> : <Moon size={16} />}
                    </button>
                    <button className="relative w-8 h-8 flex items-center justify-center rounded-md hover:bg-black/[0.04]" style={{ color: 'var(--text-3)' }}>
                        <Bell size={16} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-black/[0.04]" style={{ color: 'var(--text-3)' }}>
                        <Grid3X3 size={16} />
                    </button>
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer">
                        <span className="text-white text-sm font-bold">A</span>
                    </div>
                </div>
            </div>
            <div className="px-6 py-3">
                <h1 className="t-h1">{title}</h1>
                <p className="t-cap mt-0.5">{sub}</p>
            </div>
        </header>
    );
}

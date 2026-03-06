/* ═══════════════════════════════════════════════════════════════════
   MOCK DATA — Education CRM + CDP Platform
   ═══════════════════════════════════════════════════════════════════ */

export type LeadTemperature = 'Nóng' | 'Ấm' | 'Lạnh';
export type LeadSource = 'Facebook' | 'Website' | 'Zalo' | 'MiniApp' | 'Event' | 'Quiz';
export type PipelineStage = 'lead-moi' | 'quan-tam' | 'dang-tu-van' | 'dang-ky' | 'nhap-hoc';
export type RFMSegment = 'Loyal' | 'Promising' | 'At Risk' | 'Lost' | 'New';
export type RIASECType = 'Realistic' | 'Investigative' | 'Artistic' | 'Social' | 'Enterprising' | 'Conventional';

export interface Lead {
    id: string;
    name: string;
    initials: string;
    avatarColor: string;
    phone: string;
    school: string;
    assignedSales: string;
    temperature: LeadTemperature;
    source: LeadSource;
    major: string;
    tags: string[];
    stage: PipelineStage;
    createdDate: string;
    daysAgo: number;
    lastActivity: string;
    rfm?: { recency: number; frequency: number; engagement: number };
    channelBreakdown?: { facebook: number; zalo: number; miniapp: number };
    segment?: RFMSegment;
    riasec?: RIASECType;
    leadScore?: number;
    notes?: string[];
    activities?: Activity[];
    quizCompleted?: boolean;
    minigamePlayed?: boolean;
}

export interface Activity {
    type: 'chat' | 'quiz' | 'visit' | 'call' | 'email' | 'minigame' | 'voucher';
    description: string;
    date: string;
    channel?: string;
}

export const PIPELINE_STAGES: { id: PipelineStage; label: string; color: string }[] = [
    { id: 'lead-moi', label: 'Lead mới', color: '#6366f1' },
    { id: 'quan-tam', label: 'Quan tâm', color: '#22c55e' },
    { id: 'dang-tu-van', label: 'Đang tư vấn', color: '#f59e0b' },
    { id: 'dang-ky', label: 'Đăng ký', color: '#3b82f6' },
    { id: 'nhap-hoc', label: 'Nhập học', color: '#8b5cf6' },
];

export const AVATAR_COLORS = [
    '#6366f1', '#3b82f6', '#ec4899', '#f59e0b', '#22c55e',
    '#14b8a6', '#8b5cf6', '#ef4444', '#f97316', '#06b6d4',
    '#84cc16', '#a855f7', '#10b981', '#0ea5e9', '#d946ef',
];

const makeActivities = (): Activity[] => [
    { type: 'visit', description: 'Truy cập trang tuyển sinh', date: '2/3/2026', channel: 'Website' },
    { type: 'quiz', description: 'Hoàn thành Quiz RIASEC', date: '3/3/2026', channel: 'MiniApp' },
    { type: 'chat', description: 'Chat tư vấn ngành CNTT', date: '4/3/2026', channel: 'Zalo' },
    { type: 'minigame', description: 'Chơi minigame Spin Wheel', date: '5/3/2026', channel: 'MiniApp' },
    { type: 'voucher', description: 'Nhận voucher giảm học phí', date: '5/3/2026', channel: 'MiniApp' },
];

export const MOCK_LEADS: Lead[] = [
    // Lead mới (6)
    {
        id: 'ID13081', name: 'Nguyễn Đức Yến', initials: 'Y', avatarColor: '#f59e0b', phone: '0901234561', school: 'THPT Trần Phú',
        assignedSales: 'Sale 4', temperature: 'Ấm', source: 'Zalo', major: 'Quản trị kinh doanh', tags: ['Quản trị kinh do...'], stage: 'lead-moi',
        createdDate: '2/3/2026', daysAgo: 50, lastActivity: '5/3/2026', segment: 'New',
        rfm: { recency: 50, frequency: 4, engagement: 46 }, channelBreakdown: { facebook: 25, zalo: 55, miniapp: 20 },
        leadScore: 62, quizCompleted: true, minigamePlayed: true, riasec: 'Enterprising', activities: makeActivities(), notes: ['Đã tư vấn lần 1']
    },
    {
        id: 'ID64562', name: 'Trần Ngọc Bình', initials: 'B', avatarColor: '#6366f1', phone: '0901234562', school: 'THPT Chu Văn An',
        assignedSales: 'Sale 4', temperature: 'Ấm', source: 'MiniApp', major: 'Kỹ thuật phần mềm', tags: ['Kỹ thuật phần ...'], stage: 'lead-moi',
        createdDate: '23/2/2026', daysAgo: 50, lastActivity: '4/3/2026', segment: 'New',
        rfm: { recency: 40, frequency: 6, engagement: 58 }, channelBreakdown: { facebook: 20, zalo: 30, miniapp: 50 },
        leadScore: 71, quizCompleted: true, minigamePlayed: true, riasec: 'Investigative', activities: makeActivities()
    },
    {
        id: 'ID86333', name: 'Lê Thị Xuân', initials: 'X', avatarColor: '#ec4899', phone: '0901234563', school: 'THPT Lý Thường Kiệt',
        assignedSales: 'Sale 5', temperature: 'Ấm', source: 'Zalo', major: 'Ngôn ngữ Anh', tags: ['Ngôn ngữ Anh'], stage: 'lead-moi',
        createdDate: '26/2/2026', daysAgo: 40, lastActivity: '3/3/2026', segment: 'New',
        rfm: { recency: 45, frequency: 3, engagement: 52 }, channelBreakdown: { facebook: 30, zalo: 50, miniapp: 20 },
        leadScore: 55, quizCompleted: false, minigamePlayed: true, riasec: 'Social', activities: makeActivities()
    },
    {
        id: 'ID54246', name: 'Nguyễn Thanh Phong', initials: 'P', avatarColor: '#6366f1', phone: '0998821867', school: 'THPT Trần Phú',
        assignedSales: 'Sale 4', temperature: 'Ấm', source: 'MiniApp', major: 'Marketing số', tags: ['Marketing số'], stage: 'lead-moi',
        createdDate: '21/1/2026', daysAgo: 65, lastActivity: '2/3/2026', segment: 'Promising',
        rfm: { recency: 50, frequency: 4, engagement: 46 }, channelBreakdown: { facebook: 25, zalo: 30, miniapp: 45 },
        leadScore: 48, quizCompleted: true, minigamePlayed: false, riasec: 'Artistic', activities: makeActivities()
    },
    {
        id: 'ID76842', name: 'Trần Thị Xuân', initials: 'X', avatarColor: '#ef4444', phone: '0961213386', school: 'THPT Chu Văn An',
        assignedSales: 'Sale 2', temperature: 'Nóng', source: 'Website', major: 'Quản trị kinh doanh', tags: ['Quản trị kinh doanh'], stage: 'lead-moi',
        createdDate: '27/2/2026', daysAgo: 75, lastActivity: '6/3/2026', segment: 'Promising',
        rfm: { recency: 16, frequency: 27, engagement: 56 }, channelBreakdown: { facebook: 32, zalo: 16, miniapp: 52 },
        leadScore: 82, quizCompleted: true, minigamePlayed: true, riasec: 'Social', activities: makeActivities()
    },
    {
        id: 'ID19841', name: 'Lê Minh Mai', initials: 'M', avatarColor: '#8b5cf6', phone: '0923830742', school: 'THPT Chuyên Lam Sơn',
        assignedSales: 'Sale 3', temperature: 'Nóng', source: 'Website', major: 'Công nghệ thông tin', tags: ['Công nghệ thông tin'], stage: 'lead-moi',
        createdDate: '4/2/2026', daysAgo: 75, lastActivity: '5/3/2026', segment: 'Loyal',
        rfm: { recency: 58, frequency: 18, engagement: 81 }, channelBreakdown: { facebook: 46, zalo: 40, miniapp: 14 },
        leadScore: 91, quizCompleted: true, minigamePlayed: true, riasec: 'Investigative', activities: makeActivities()
    },

    // Quan tâm (8)
    {
        id: 'ID50108', name: 'Phan Minh Bình', initials: 'B', avatarColor: '#3b82f6', phone: '0911234561', school: 'THPT Nguyễn Huệ',
        assignedSales: 'Sale 1', temperature: 'Ấm', source: 'MiniApp', major: 'Công nghệ thông tin', tags: ['Công nghệ thông...'], stage: 'quan-tam',
        createdDate: '1/3/2026', daysAgo: 65, lastActivity: '4/3/2026', segment: 'Promising',
        rfm: { recency: 30, frequency: 10, engagement: 70 }, channelBreakdown: { facebook: 30, zalo: 25, miniapp: 45 },
        leadScore: 76, quizCompleted: true, minigamePlayed: true, riasec: 'Realistic', activities: makeActivities()
    },
    {
        id: 'ID82491', name: 'Nguyễn Đức Hùng', initials: 'H', avatarColor: '#f59e0b', phone: '0911234562', school: 'THPT Lê Lợi',
        assignedSales: 'Sale 3', temperature: 'Ấm', source: 'MiniApp', major: 'Quản trị kinh doanh', tags: ['Quản trị kinh do...'], stage: 'quan-tam',
        createdDate: '4/2/2026', daysAgo: 48, lastActivity: '3/3/2026', segment: 'Promising',
        rfm: { recency: 25, frequency: 8, engagement: 65 }, channelBreakdown: { facebook: 35, zalo: 30, miniapp: 35 },
        leadScore: 68, quizCompleted: false, minigamePlayed: true, riasec: 'Enterprising', activities: makeActivities()
    },
    {
        id: 'ID54380', name: 'Trần Đức Giang', initials: 'G', avatarColor: '#22c55e', phone: '0911234563', school: 'THPT Phan Đình Phùng',
        assignedSales: 'Sale 4', temperature: 'Ấm', source: 'MiniApp', major: 'Ngôn ngữ Anh', tags: ['Ngôn ngữ Anh'], stage: 'quan-tam',
        createdDate: '4/2/2026', daysAgo: 60, lastActivity: '5/3/2026', segment: 'At Risk',
        rfm: { recency: 22, frequency: 12, engagement: 75 }, channelBreakdown: { facebook: 40, zalo: 35, miniapp: 25 },
        leadScore: 73, quizCompleted: true, minigamePlayed: false, riasec: 'Conventional', activities: makeActivities()
    },
    {
        id: 'ID72793', name: 'Phan Văn Oanh', initials: 'O', avatarColor: '#f97316', phone: '0912319586', school: 'THPT Chuyên Lam Sơn',
        assignedSales: 'Sale 5', temperature: 'Nóng', source: 'MiniApp', major: 'Quản trị kinh doanh', tags: ['Quản trị kinh do...'], stage: 'quan-tam',
        createdDate: '11/2/2026', daysAgo: 95, lastActivity: '6/3/2026', segment: 'Promising',
        rfm: { recency: 30, frequency: 12, engagement: 65 }, channelBreakdown: { facebook: 57, zalo: 16, miniapp: 27 },
        leadScore: 78, quizCompleted: true, minigamePlayed: true, riasec: 'Social', activities: makeActivities()
    },
    {
        id: 'ID30019', name: 'Nguyễn Thanh Uy', initials: 'U', avatarColor: '#06b6d4', phone: '0975439109', school: 'THPT Chu Văn An',
        assignedSales: 'Sale 3', temperature: 'Nóng', source: 'MiniApp', major: 'Marketing số', tags: ['Marketing số'], stage: 'quan-tam',
        createdDate: '20/2/2026', daysAgo: 95, lastActivity: '4/3/2026', segment: 'At Risk',
        rfm: { recency: 74, frequency: 3, engagement: 29 }, channelBreakdown: { facebook: 40, zalo: 35, miniapp: 25 },
        leadScore: 35, quizCompleted: false, minigamePlayed: false, riasec: 'Artistic', activities: makeActivities()
    },
    {
        id: 'ID89885', name: 'Trần Văn Giang', initials: 'G', avatarColor: '#22c55e', phone: '0937750390', school: 'THPT Quốc Học',
        assignedSales: 'Sale 3', temperature: 'Ấm', source: 'Website', major: 'Marketing số', tags: ['Marketing số'], stage: 'quan-tam',
        createdDate: '22/2/2026', daysAgo: 60, lastActivity: '5/3/2026', segment: 'At Risk',
        rfm: { recency: 77, frequency: 6, engagement: 73 }, channelBreakdown: { facebook: 50, zalo: 39, miniapp: 11 },
        leadScore: 52, quizCompleted: true, minigamePlayed: true, riasec: 'Investigative', activities: makeActivities()
    },
    {
        id: 'ID93210', name: 'Vũ Thị Hương', initials: 'H', avatarColor: '#d946ef', phone: '0911234567', school: 'THPT Bùi Thị Xuân',
        assignedSales: 'Sale 2', temperature: 'Lạnh', source: 'Facebook', major: 'Kỹ thuật phần mềm', tags: ['Kỹ thuật phần mềm'], stage: 'quan-tam',
        createdDate: '15/2/2026', daysAgo: 55, lastActivity: '2/3/2026', segment: 'Lost',
        rfm: { recency: 60, frequency: 2, engagement: 38 }, channelBreakdown: { facebook: 65, zalo: 20, miniapp: 15 },
        leadScore: 28, quizCompleted: false, minigamePlayed: false, activities: makeActivities()
    },
    {
        id: 'ID44521', name: 'Đỗ Văn Khôi', initials: 'K', avatarColor: '#10b981', phone: '0911234568', school: 'THPT Nguyễn Trãi',
        assignedSales: 'Sale 1', temperature: 'Ấm', source: 'Event', major: 'Marketing số', tags: ['Marketing số'], stage: 'quan-tam',
        createdDate: '18/2/2026', daysAgo: 45, lastActivity: '4/3/2026', segment: 'Promising',
        rfm: { recency: 35, frequency: 7, engagement: 60 }, channelBreakdown: { facebook: 45, zalo: 30, miniapp: 25 },
        leadScore: 65, quizCompleted: true, minigamePlayed: true, riasec: 'Realistic', activities: makeActivities()
    },

    // Đang tư vấn (5)
    {
        id: 'ID11559', name: 'Nguyễn Ngọc An', initials: 'A', avatarColor: '#6366f1', phone: '0921234561', school: 'THPT Lev Tolstoy',
        assignedSales: 'Sale 5', temperature: 'Ấm', source: 'Zalo', major: 'Quản trị kinh doanh', tags: ['Quản trị kinh do...'], stage: 'dang-tu-van',
        createdDate: '22/2/2026', daysAgo: 65, lastActivity: '5/3/2026', segment: 'Promising',
        rfm: { recency: 28, frequency: 9, engagement: 72 }, channelBreakdown: { facebook: 25, zalo: 50, miniapp: 25 },
        leadScore: 74, quizCompleted: true, minigamePlayed: true, riasec: 'Social', activities: makeActivities()
    },
    {
        id: 'ID74225', name: 'Trần Ngọc Oanh', initials: 'O', avatarColor: '#ec4899', phone: '0921234562', school: 'THPT An Lạc',
        assignedSales: 'Sale 3', temperature: 'Nóng', source: 'Quiz', major: 'Công nghệ thông tin', tags: ['Công nghệ thông...'], stage: 'dang-tu-van',
        createdDate: '1/3/2026', daysAgo: 75, lastActivity: '6/3/2026', segment: 'Loyal',
        rfm: { recency: 8, frequency: 15, engagement: 88 }, channelBreakdown: { facebook: 20, zalo: 35, miniapp: 45 },
        leadScore: 93, quizCompleted: true, minigamePlayed: true, riasec: 'Investigative', activities: makeActivities()
    },
    {
        id: 'ID77876', name: 'Lê Hải Dung', initials: 'D', avatarColor: '#f59e0b', phone: '0921234563', school: 'THPT Hùng Vương',
        assignedSales: 'Sale 2', temperature: 'Ấm', source: 'Zalo', major: 'Ngôn ngữ Anh', tags: ['Ngôn ngữ Anh'], stage: 'dang-tu-van',
        createdDate: '25/2/2026', daysAgo: 60, lastActivity: '4/3/2026', segment: 'Promising',
        rfm: { recency: 32, frequency: 8, engagement: 68 }, channelBreakdown: { facebook: 35, zalo: 45, miniapp: 20 },
        leadScore: 69, quizCompleted: true, minigamePlayed: false, riasec: 'Artistic', activities: makeActivities()
    },
    {
        id: 'ID56351', name: 'Nguyễn Thị Sơn', initials: 'S', avatarColor: '#14b8a6', phone: '0920248102', school: 'THPT Chuyên Lam Sơn',
        assignedSales: 'Sale 3', temperature: 'Nóng', source: 'Zalo', major: 'Kỹ thuật phần mềm', tags: ['Kỹ thuật phần mềm'], stage: 'dang-tu-van',
        createdDate: '6/3/2026', daysAgo: 70, lastActivity: '6/3/2026', segment: 'Loyal',
        rfm: { recency: 87, frequency: 26, engagement: 69 }, channelBreakdown: { facebook: 20, zalo: 37, miniapp: 43 },
        leadScore: 88, quizCompleted: true, minigamePlayed: true, riasec: 'Realistic', activities: makeActivities()
    },
    {
        id: 'ID86506', name: 'Trần Minh Nam', initials: 'N', avatarColor: '#3b82f6', phone: '0938480812', school: 'THPT Quốc Học',
        assignedSales: 'Sale 4', temperature: 'Lạnh', source: 'MiniApp', major: 'Marketing số', tags: ['Marketing số'], stage: 'dang-tu-van',
        createdDate: '19/2/2026', daysAgo: 30, lastActivity: '1/3/2026', segment: 'At Risk',
        rfm: { recency: 68, frequency: 1, engagement: 45 }, channelBreakdown: { facebook: 35, zalo: 40, miniapp: 25 },
        leadScore: 32, quizCompleted: false, minigamePlayed: false, activities: makeActivities()
    },

    // Đăng ký (4)
    {
        id: 'ID36001', name: 'Huỳnh Minh Cường', initials: 'C', avatarColor: '#06b6d4', phone: '0931234561', school: 'THPT An Lạc',
        assignedSales: 'Sale 2', temperature: 'Ấm', source: 'Zalo', major: 'Kỹ thuật phần mềm', tags: ['Kỹ thuật phần ...'], stage: 'dang-ky',
        createdDate: '25/2/2026', daysAgo: 58, lastActivity: '5/3/2026', segment: 'Loyal',
        rfm: { recency: 18, frequency: 11, engagement: 79 }, channelBreakdown: { facebook: 25, zalo: 55, miniapp: 20 },
        leadScore: 85, quizCompleted: true, minigamePlayed: true, riasec: 'Conventional', activities: makeActivities()
    },
    {
        id: 'ID35003', name: 'Phan Đức Quân', initials: 'Q', avatarColor: '#ef4444', phone: '0931234562', school: 'THPT Nguyễn Đình Chiểu',
        assignedSales: 'Sale 2', temperature: 'Nóng', source: 'Facebook', major: 'Kỹ thuật phần mềm', tags: ['Kỹ thuật phần ...'], stage: 'dang-ky',
        createdDate: '21/2/2026', daysAgo: 100, lastActivity: '6/3/2026', segment: 'Loyal',
        rfm: { recency: 5, frequency: 22, engagement: 92 }, channelBreakdown: { facebook: 60, zalo: 25, miniapp: 15 },
        leadScore: 96, quizCompleted: true, minigamePlayed: true, riasec: 'Investigative', activities: makeActivities()
    },
    {
        id: 'ID28484', name: 'Nguyễn Hải Quân', initials: 'Q', avatarColor: '#8b5cf6', phone: '0931234563', school: 'THPT Lê Quý Đôn',
        assignedSales: 'Sale 1', temperature: 'Nóng', source: 'MiniApp', major: 'Quản trị kinh doanh', tags: ['Quản trị kinh do...'], stage: 'dang-ky',
        createdDate: '19/2/2026', daysAgo: 75, lastActivity: '5/3/2026', segment: 'Loyal',
        rfm: { recency: 12, frequency: 18, engagement: 85 }, channelBreakdown: { facebook: 30, zalo: 25, miniapp: 45 },
        leadScore: 89, quizCompleted: true, minigamePlayed: true, riasec: 'Enterprising', activities: makeActivities()
    },
    {
        id: 'ID88851', name: 'Huỳnh Ngọc Phong', initials: 'H', avatarColor: '#6366f1', phone: '0912319586', school: 'THPT Chuyên Lam Sơn',
        assignedSales: 'Sale 1', temperature: 'Ấm', source: 'MiniApp', major: 'Kỹ thuật phần mềm', tags: ['Kỹ thuật phần mềm'], stage: 'dang-ky',
        createdDate: '5/3/2026', daysAgo: 67, lastActivity: '6/3/2026', segment: 'Promising',
        rfm: { recency: 22, frequency: 9, engagement: 78 }, channelBreakdown: { facebook: 30, zalo: 45, miniapp: 25 },
        leadScore: 74, quizCompleted: true, minigamePlayed: false, riasec: 'Realistic', activities: makeActivities()
    },

    // Nhập học (5)
    {
        id: 'ID22001', name: 'Đặng Quốc Thắng', initials: 'T', avatarColor: '#8b5cf6', phone: '0907654321', school: 'THPT Chu Văn An',
        assignedSales: 'Sale 2', temperature: 'Nóng', source: 'Zalo', major: 'Kỹ thuật phần mềm', tags: ['Kỹ thuật phần mềm'], stage: 'nhap-hoc',
        createdDate: '10/1/2026', daysAgo: 90, lastActivity: '6/3/2026', segment: 'Loyal',
        rfm: { recency: 5, frequency: 30, engagement: 95 }, channelBreakdown: { facebook: 20, zalo: 55, miniapp: 25 },
        leadScore: 98, quizCompleted: true, minigamePlayed: true, riasec: 'Investigative', activities: makeActivities()
    },
    {
        id: 'ID22002', name: 'Vũ Thị Lan', initials: 'L', avatarColor: '#ef4444', phone: '0906543210', school: 'THPT Quốc Học',
        assignedSales: 'Sale 1', temperature: 'Nóng', source: 'MiniApp', major: 'Ngôn ngữ Anh', tags: ['Ngôn ngữ Anh'], stage: 'nhap-hoc',
        createdDate: '5/1/2026', daysAgo: 95, lastActivity: '5/3/2026', segment: 'Loyal',
        rfm: { recency: 7, frequency: 22, engagement: 88 }, channelBreakdown: { facebook: 15, zalo: 25, miniapp: 60 },
        leadScore: 94, quizCompleted: true, minigamePlayed: true, riasec: 'Social', activities: makeActivities()
    },
    {
        id: 'ID22003', name: 'Phạm Thị Ngọc', initials: 'N', avatarColor: '#22c55e', phone: '0905432109', school: 'THPT Nguyễn Huệ',
        assignedSales: 'Sale 3', temperature: 'Nóng', source: 'Facebook', major: 'Công nghệ thông tin', tags: ['Công nghệ thông tin'], stage: 'nhap-hoc',
        createdDate: '8/1/2026', daysAgo: 88, lastActivity: '6/3/2026', segment: 'Loyal',
        rfm: { recency: 4, frequency: 28, engagement: 96 }, channelBreakdown: { facebook: 55, zalo: 30, miniapp: 15 },
        leadScore: 97, quizCompleted: true, minigamePlayed: true, riasec: 'Realistic', activities: makeActivities()
    },
    {
        id: 'ID22004', name: 'Hoàng Đình Tuấn', initials: 'T', avatarColor: '#f59e0b', phone: '0904321098', school: 'THPT Phan Đình Phùng',
        assignedSales: 'Sale 4', temperature: 'Nóng', source: 'Website', major: 'Marketing số', tags: ['Marketing số'], stage: 'nhap-hoc',
        createdDate: '12/1/2026', daysAgo: 85, lastActivity: '5/3/2026', segment: 'Loyal',
        rfm: { recency: 6, frequency: 25, engagement: 91 }, channelBreakdown: { facebook: 30, zalo: 40, miniapp: 30 },
        leadScore: 95, quizCompleted: true, minigamePlayed: true, riasec: 'Enterprising', activities: makeActivities()
    },
    {
        id: 'ID22005', name: 'Lý Kim Ngân', initials: 'N', avatarColor: '#d946ef', phone: '0903210987', school: 'THPT Lê Lợi',
        assignedSales: 'Sale 5', temperature: 'Ấm', source: 'MiniApp', major: 'Quản trị kinh doanh', tags: ['Quản trị kinh doanh'], stage: 'nhap-hoc',
        createdDate: '15/1/2026', daysAgo: 80, lastActivity: '4/3/2026', segment: 'Loyal',
        rfm: { recency: 10, frequency: 20, engagement: 82 }, channelBreakdown: { facebook: 20, zalo: 35, miniapp: 45 },
        leadScore: 87, quizCompleted: true, minigamePlayed: true, riasec: 'Conventional', activities: makeActivities()
    },
];

/* ─── Chart Data ─────────────────────────────────── */
export const LEAD_SOURCE_DATA = [
    { name: 'Facebook', value: 38, color: '#3b82f6' },
    { name: 'Zalo', value: 27, color: '#22c55e' },
    { name: 'MiniApp', value: 20, color: '#8b5cf6' },
    { name: 'Website', value: 10, color: '#f59e0b' },
    { name: 'Event', value: 5, color: '#ef4444' },
];

export const REGION_DATA = [
    { region: 'Thanh Hóa', count: 18 },
    { region: 'TP.HCM', count: 12 },
    { region: 'Đà Nẵng', count: 8 },
    { region: 'Hải Phòng', count: 6 },
    { region: 'Nghệ An', count: 5 },
    { region: 'Hà Nội', count: 4 },
];

export const CONVERSION_BY_GRADE = [
    { grade: 'Lớp 10', total: 8, enrolled: 1, rate: 12.5 },
    { grade: 'Lớp 11', total: 13, enrolled: 6, rate: 46.2 },
    { grade: 'Lớp 12', total: 9, enrolled: 8, rate: 88.9 },
];

export const HEATMAP_DATA: number[][] = [
    [5, 8, 12, 15, 20, 18, 22, 30, 35, 28, 25, 20, 15, 18, 22, 35, 45, 55, 60, 50, 40, 30, 20, 10],
    [8, 10, 14, 18, 22, 20, 25, 32, 38, 30, 28, 22, 18, 20, 25, 38, 48, 58, 65, 52, 42, 35, 22, 12],
    [6, 9, 13, 16, 21, 19, 23, 31, 36, 29, 26, 21, 16, 19, 23, 36, 46, 56, 62, 51, 41, 32, 21, 11],
    [7, 11, 15, 19, 23, 21, 26, 33, 39, 31, 29, 23, 19, 21, 26, 39, 49, 59, 66, 53, 43, 36, 23, 13],
    [9, 12, 16, 20, 24, 22, 27, 34, 40, 32, 30, 24, 20, 22, 27, 40, 50, 60, 68, 55, 45, 37, 24, 14],
    [12, 15, 19, 23, 28, 26, 32, 42, 48, 38, 36, 28, 24, 26, 32, 48, 68, 80, 90, 75, 60, 48, 32, 18],
    [10, 14, 18, 22, 26, 24, 29, 38, 44, 35, 33, 26, 22, 24, 29, 44, 60, 72, 80, 68, 55, 44, 29, 16],
];

export const LEAD_SCORE_RADAR = [
    { source: 'Facebook', score: 72 },
    { source: 'Zalo', score: 68 },
    { source: 'MiniApp', score: 85 },
    { source: 'Website', score: 60 },
    { source: 'Quiz', score: 78 },
    { source: 'Minigame', score: 65 },
];

export const RFM_STUDENTS = [
    { name: 'Hoàng Thanh Dung', phone: '0938480812', lastContact: '68 ngày trước', frequency: 1, engagement: 45, segment: 'At Risk' as RFMSegment },
    { name: 'Trần Văn Giang', phone: '0975439109', lastContact: '74 ngày trước', frequency: 3, engagement: 29, segment: 'At Risk' as RFMSegment },
    { name: 'Huỳnh Văn Vân', phone: '0937750390', lastContact: '77 ngày trước', frequency: 6, engagement: 73, segment: 'At Risk' as RFMSegment },
    { name: 'Hoàng Ngọc Sơn', phone: '0920248102', lastContact: '87 ngày trước', frequency: 26, engagement: 69, segment: 'Lost' as RFMSegment },
];

export const RIASEC_DATA = [
    { type: 'Realistic', count: 4, color: '#ef4444', desc: 'Thực tế', majors: ['Kỹ thuật phần mềm', 'Cơ khí'] },
    { type: 'Investigative', count: 5, color: '#3b82f6', desc: 'Nghiên cứu', majors: ['CNTT', 'Khoa học dữ liệu'] },
    { type: 'Artistic', count: 3, color: '#8b5cf6', desc: 'Nghệ thuật', majors: ['Thiết kế đồ họa', 'Truyền thông'] },
    { type: 'Social', count: 4, color: '#22c55e', desc: 'Xã hội', majors: ['Ngôn ngữ Anh', 'Giáo dục'] },
    { type: 'Enterprising', count: 3, color: '#f59e0b', desc: 'Doanh nhân', majors: ['Quản trị kinh doanh', 'Marketing'] },
    { type: 'Conventional', count: 2, color: '#06b6d4', desc: 'Quy ước', majors: ['Kế toán', 'Tài chính ngân hàng'] },
];

export const QUIZ_QUESTIONS = [
    { q: 'Bạn thích làm việc với?', options: ['Máy móc, công cụ', 'Sách vở, nghiên cứu', 'Nghệ thuật sáng tạo', 'Con người, giao tiếp', 'Kinh doanh, lãnh đạo', 'Quy trình, hệ thống'], map: ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'] as RIASECType[] },
    { q: 'Hoạt động nào bạn thích nhất?', options: ['Sửa chữa đồ đạc', 'Giải câu đố khó', 'Vẽ tranh / viết nhạc', 'Giúp đỡ người khác', 'Tổ chức sự kiện', 'Sắp xếp tài liệu'], map: ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'] as RIASECType[] },
    { q: 'Môi trường làm việc lý tưởng?', options: ['Ngoài trời / phòng lab', 'Thư viện / phòng nghiên cứu', 'Studio sáng tạo', 'Cộng đồng / trường học', 'Văn phòng kinh doanh', 'Văn phòng có quy trình rõ'], map: ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'] as RIASECType[] },
    { q: 'Kỹ năng bạn tự tin nhất?', options: ['Kỹ thuật, thực hành', 'Phân tích, logic', 'Sáng tạo, tưởng tượng', 'Giao tiếp, cảm thông', 'Thuyết phục, quản lý', 'Tổ chức, chi tiết'], map: ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'] as RIASECType[] },
    { q: 'Bạn muốn đóng góp gì cho xã hội?', options: ['Xây dựng cơ sở hạ tầng', 'Phát minh công nghệ mới', 'Truyền cảm hứng qua nghệ thuật', 'Chăm sóc sức khỏe cộng đồng', 'Tạo việc làm, phát triển kinh tế', 'Cải thiện hệ thống quản lý'], map: ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'] as RIASECType[] },
];

export const CAMPAIGNS = [
    { id: 1, name: 'Mùa tuyển sinh 2026', status: 'active', channel: 'Facebook', budget: 15000000, spent: 8500000, leads: 120, conversions: 18, startDate: '1/2/2026', endDate: '30/4/2026' },
    { id: 2, name: 'Open Day tháng 3', status: 'active', channel: 'Zalo', budget: 5000000, spent: 3200000, leads: 85, conversions: 12, startDate: '1/3/2026', endDate: '31/3/2026' },
    { id: 3, name: 'Minigame RIASEC', status: 'completed', channel: 'MiniApp', budget: 2000000, spent: 2000000, leads: 200, conversions: 35, startDate: '1/1/2026', endDate: '28/2/2026' },
    { id: 4, name: 'Học bổng Xuân 2026', status: 'draft', channel: 'Email', budget: 3000000, spent: 0, leads: 0, conversions: 0, startDate: '15/3/2026', endDate: '15/4/2026' },
    { id: 5, name: 'Retargeting Lớp 12', status: 'active', channel: 'Facebook', budget: 8000000, spent: 4000000, leads: 65, conversions: 8, startDate: '15/2/2026', endDate: '15/4/2026' },
];

export const COURSES = [
    { id: 1, name: 'Công nghệ thông tin', students: 120, progress: 75, modules: 12, duration: '4 năm' },
    { id: 2, name: 'Quản trị kinh doanh', students: 98, progress: 68, modules: 10, duration: '4 năm' },
    { id: 3, name: 'Ngôn ngữ Anh', students: 85, progress: 82, modules: 8, duration: '4 năm' },
    { id: 4, name: 'Kỹ thuật phần mềm', students: 76, progress: 71, modules: 14, duration: '4 năm' },
    { id: 5, name: 'Marketing số', students: 64, progress: 65, modules: 9, duration: '4 năm' },
    { id: 6, name: 'Thiết kế đồ họa', students: 52, progress: 78, modules: 11, duration: '4 năm' },
];

export const MINIGAME_FUNNEL = [
    { stage: 'Chơi Minigame', count: 200, color: '#6366f1' },
    { stage: 'Quan tâm', count: 140, color: '#3b82f6' },
    { stage: 'Đang tư vấn', count: 85, color: '#22c55e' },
    { stage: 'Nhập học', count: 35, color: '#f59e0b' },
];

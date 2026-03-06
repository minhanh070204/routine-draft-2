'use client';

import {
    PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip,
    LineChart, Line, CartesianGrid, ResponsiveContainer, Legend,
    AreaChart, Area, FunnelChart, Funnel, LabelList
} from 'recharts';
import {
    LEAD_SOURCE_DATA, MAJOR_INTEREST_DATA, TEMPERATURE_DATA,
    FUNNEL_DATA, TREND_DATA
} from '@/lib/mockData';

export default function CDPAnalytics() {
    return (
        <div className="flex-1 overflow-auto bg-gray-50 p-6">
            <div className="grid grid-cols-12 gap-5">

                {/* Lead Source Pie */}
                <div className="col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-700 mb-4">📊 Phân bổ nguồn Lead</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={LEAD_SOURCE_DATA}
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={80}
                                paddingAngle={3}
                                dataKey="value"
                            >
                                {LEAD_SOURCE_DATA.map((entry, index) => (
                                    <Cell key={index} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => [`${value}%`, '']} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-1 mt-2">
                        {LEAD_SOURCE_DATA.map((item) => (
                            <div key={item.name} className="flex items-center gap-1.5 text-xs">
                                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></div>
                                <span className="text-gray-600">{item.name} <span className="font-medium">{item.value}%</span></span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Major Interest Bar */}
                <div className="col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-700 mb-4">🎓 Quan tâm theo ngành học</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={MAJOR_INTEREST_DATA} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                            <XAxis type="number" tick={{ fontSize: 10 }} />
                            <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} width={100} />
                            <Tooltip />
                            <Bar dataKey="value" fill="#6366f1" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Temperature Donut */}
                <div className="col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-700 mb-4">🌡️ Nhiệt độ lead</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={TEMPERATURE_DATA}
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={80}
                                paddingAngle={3}
                                dataKey="value"
                            >
                                {TEMPERATURE_DATA.map((entry, index) => (
                                    <Cell key={index} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="flex justify-center gap-4 mt-2">
                        {TEMPERATURE_DATA.map((item) => (
                            <div key={item.name} className="flex items-center gap-1.5 text-xs">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                                <span className="text-gray-600">{item.name}: <span className="font-bold">{item.value}</span></span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Conversion Funnel */}
                <div className="col-span-6 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-700 mb-4">📉 Phễu chuyển đổi</h3>
                    <div className="space-y-2.5">
                        {FUNNEL_DATA.map((item, index) => {
                            const pct = Math.round((item.count / FUNNEL_DATA[0].count) * 100);
                            return (
                                <div key={item.stage} className="flex items-center gap-3">
                                    <div className="text-xs text-gray-500 w-20 flex-shrink-0">{item.stage}</div>
                                    <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                                        <div
                                            className="h-full rounded-full flex items-center justify-end pr-2 transition-all duration-700"
                                            style={{ width: `${pct}%`, backgroundColor: item.color }}
                                        >
                                            <span className="text-white text-[10px] font-medium">{item.count}</span>
                                        </div>
                                    </div>
                                    <div className="text-[10px] text-gray-500 w-10 flex-shrink-0 text-right">{pct}%</div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Lead Trend */}
                <div className="col-span-6 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-gray-700">📈 Xu hướng Lead theo thời gian</h3>
                        <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-medium">+18% so tuần trước</span>
                    </div>
                    <ResponsiveContainer width="100%" height={180}>
                        <AreaChart data={TREND_DATA}>
                            <defs>
                                <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="completeGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="date" tick={{ fontSize: 9 }} />
                            <YAxis tick={{ fontSize: 9 }} />
                            <Tooltip />
                            <Legend iconSize={8} wrapperStyle={{ fontSize: '11px' }} />
                            <Area type="monotone" dataKey="leads" stroke="#6366f1" fill="url(#leadGrad)" strokeWidth={2} name="Truy cập" dot={false} />
                            <Area type="monotone" dataKey="completed" stroke="#22c55e" fill="url(#completeGrad)" strokeWidth={2} strokeDasharray="5 5" name="Hoàn thành" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

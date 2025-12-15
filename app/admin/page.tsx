"use client";

import { TrendingUp, Users, Calendar, FileText } from "lucide-react";

export default function AdminDashboard() {
    const stats = [
        { name: "Всего спортсменов", value: "1,234", change: "+12%", icon: <Users className="text-blue-400" /> },
        { name: "Активные турниры", value: "3", change: "Сейчас идут", icon: <TrendingUp className="text-green-400" /> },
        { name: "Новости за месяц", value: "24", change: "+4", icon: <FileText className="text-purple-400" /> },
        { name: "Заявки на вступление", value: "15", change: "Новые", icon: <Calendar className="text-orange-400" /> },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Обзор</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-950 border border-white/10 p-6 rounded-xl">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2 bg-white/5 rounded-lg">{stat.icon}</div>
                            <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded">
                                {stat.change}
                            </span>
                        </div>
                        <div className="text-3xl font-bold mb-1">{stat.value}</div>
                        <div className="text-slate-400 text-sm">{stat.name}</div>
                    </div>
                ))}
            </div>

            <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
                <h2 className="text-xl font-bold mb-4">Последние действия</h2>
                <div className="space-y-4">
                    {[1, 2, 3].map((_, i) => (
                        <div key={i} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0">
                            <div>
                                <div className="font-medium">Добавлена новость "Итоги чемпионата"</div>
                                <div className="text-sm text-slate-400">Admin • 2 часа назад</div>
                            </div>
                            <button className="text-sm text-kz-blue hover:underline">Просмотреть</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

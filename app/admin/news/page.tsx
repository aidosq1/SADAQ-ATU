"use client";

import { Edit, Plus, Trash2, FileText, Calendar } from "lucide-react";

export default function AdminNewsPage() {
    const news = [
        { id: 1, title: "Итоги чемпионата Азии", date: "12.10.2025", author: "Admin", status: "Published" },
        { id: 2, title: "Новые правила отбора", date: "05.10.2025", author: "Editor", status: "Draft" },
        { id: 3, title: "Открытие сезона 2026", date: "01.10.2025", author: "Admin", status: "Published" },
    ];

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Управление Новостями</h1>
                <button className="bg-kz-blue text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-600 transition-colors">
                    <Plus className="w-5 h-5" />
                    Создать новость
                </button>
            </div>

            <div className="bg-slate-950 border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 text-slate-400 uppercase font-bold tracking-wider">
                        <tr>
                            <th className="p-4">Заголовок</th>
                            <th className="p-4">Дата</th>
                            <th className="p-4">Автор</th>
                            <th className="p-4">Статус</th>
                            <th className="p-4 text-right">Действия</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {news.map((item) => (
                            <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-4 font-semibold text-white flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">
                                        <FileText className="w-4 h-4 text-slate-400" />
                                    </div>
                                    {item.title}
                                </td>
                                <td className="p-4 text-slate-400">{item.date}</td>
                                <td className="p-4 text-slate-400">{item.author}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${item.status === "Published" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                                        }`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-white/10 rounded text-blue-400">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded text-red-400">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

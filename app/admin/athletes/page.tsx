"use client";

import { Edit, Plus, Trash2, Search, TrendingUp } from "lucide-react";

export default function AdminAthletesPage() {
    // Mock Data
    const athletes = [
        { id: 1, name: "Ахметов Диас", region: "Astana", points: 1250, rank: 1 },
        { id: 2, name: "Жумабеков Арман", region: "Almaty", points: 1100, rank: 2 },
        { id: 3, name: "Сарсенов Ержан", region: "Shymkent", points: 1050, rank: 3 },
        { id: 4, name: "Ким Алексей", region: "Karaganda", points: 980, rank: 4 },
    ];

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Спортсмены и Рейтинги</h1>
                <button className="bg-kz-blue text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-600 transition-colors">
                    <Plus className="w-5 h-5" />
                    Добавить спортсмена
                </button>
            </div>

            <div className="bg-slate-950 border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 text-slate-400 uppercase font-bold tracking-wider">
                        <tr>
                            <th className="p-4 w-20 text-center">Rank</th>
                            <th className="p-4">ФИО</th>
                            <th className="p-4">Регион</th>
                            <th className="p-4">Очки (Points)</th>
                            <th className="p-4 text-right">Действия</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {athletes.map((item) => (
                            <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-4 text-center font-bold text-slate-500">{item.rank}</td>
                                <td className="p-4 font-semibold text-white">{item.name}</td>
                                <td className="p-4 text-slate-400">{item.region}</td>
                                <td className="p-4 font-mono font-bold text-kz-gold text-lg">
                                    {item.points}
                                </td>
                                <td className="p-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-white/10 rounded text-blue-400" title="Изменить очки">
                                            <TrendingUp className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded text-slate-400" title="Редактировать профиль">
                                            <Edit className="w-4 h-4" />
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

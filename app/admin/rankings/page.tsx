"use client";

import { Trophy, RefreshCw, Save } from "lucide-react";

export default function AdminRankingsPage() {
    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Настройка Рейтингов</h1>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-green-700 transition-colors">
                    <RefreshCw className="w-5 h-5" />
                    Пересчитать очки
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Trophy className="text-kz-gold w-5 h-5" />
                        Коэффициенты турниров
                    </h3>
                    <div className="space-y-4">
                        {[
                            { name: "Чемпионат РК", coef: "2.5" },
                            { name: "Кубок Федерации", coef: "1.5" },
                            { name: "Областные турниры", coef: "1.0" },
                        ].map((t, idx) => (
                            <div key={idx} className="flex items-center justify-between">
                                <span className="text-slate-300">{t.name}</span>
                                <input
                                    type="text"
                                    defaultValue={t.coef}
                                    className="w-20 bg-white/5 border border-white/10 rounded p-2 text-center text-white"
                                />
                            </div>
                        ))}
                        <button className="w-full mt-4 bg-white/10 text-white py-2 rounded hover:bg-white/20 transition-colors">
                            Сохранить коэффициенты
                        </button>
                    </div>
                </div>

                <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
                    <h3 className="text-xl font-bold mb-4">Сезоны</h3>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 bg-kz-blue/20 border border-kz-blue/50 rounded-lg">
                            <span className="font-bold text-white">Сезон 2025</span>
                            <span className="text-xs bg-kz-blue text-white px-2 py-1 rounded">Активен</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-lg opacity-50">
                            <span className="text-slate-400">Сезон 2024</span>
                            <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">Архив</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

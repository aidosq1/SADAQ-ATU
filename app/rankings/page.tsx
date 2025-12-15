"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Download, Search, Trophy } from "lucide-react";

export default function RankingsPage() {
    const { t, language } = useLanguage();

    const rankings = [
        { place: 1, name_ru: "Ахметов Диас", name_kk: "Ахметов Диас", region: "Astana", points: 1250, change: 0 },
        { place: 2, name_ru: "Жумабеков Арман", name_kk: "Жұмабеков Арман", region: "Almaty", points: 1100, change: 1 },
        { place: 3, name_ru: "Сарсенов Ержан", name_kk: "Сәрсенов Ержан", region: "Shymkent", points: 1050, change: -1 },
        { place: 4, name_ru: "Ким Алексей", name_kk: "Ким Алексей", region: "Karaganda", points: 980, change: 2 },
        { place: 5, name_ru: "Болатов Нурлан", name_kk: "Болатов Нұрлан", region: "Aktobe", points: 950, change: 0 },
        { place: 6, name_ru: "Искаков Руслан", name_kk: "Исқақов Руслан", region: "Astana", points: 900, change: 0 },
        { place: 7, name_ru: "Ван Дмитрий", name_kk: "Ван Дмитрий", region: "Almaty", points: 880, change: -2 },
        { place: 8, name_ru: "Абдрахманов Кайрат", name_kk: "Әбдірахманов Қайрат", region: "Taraz", points: 850, change: 3 },
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    {t("nav.sport.rankings")}
                </h1>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <div className="relative flex-grow">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder={language === "ru" ? "Поиск спортсмена..." : "Спортшыны іздеу..."}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-kz-blue outline-hidden transition-colors"
                        />
                    </div>
                    <select className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-kz-blue outline-hidden">
                        <option>2024</option>
                        <option>2023</option>
                    </select>
                    <select className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-kz-blue outline-hidden">
                        <option>{language === "ru" ? "Мужчины" : "Ерлер"}</option>
                        <option>{language === "ru" ? "Женщины" : "Әйелдер"}</option>
                    </select>
                </div>

                {/* Table */}
                <div className="bg-slate-900/50 border border-white/10 rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
                                <tr>
                                    <th className="p-4 w-20 text-center">#</th>
                                    <th className="p-4">{language === "ru" ? "Спортсмен" : "Спортшы"}</th>
                                    <th className="p-4">{t("nav.federation.regions")}</th>
                                    <th className="p-4 text-right">Points</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-sm">
                                {rankings.map((athlete) => (
                                    <tr key={athlete.place} className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4 text-center font-bold text-slate-500 group-hover:text-white">
                                            {athlete.place}
                                        </td>
                                        <td className="p-4 font-semibold text-white">
                                            {language === "ru" ? athlete.name_ru : athlete.name_kk}
                                        </td>
                                        <td className="p-4 text-slate-400">
                                            {athlete.region}
                                        </td>
                                        <td className="p-4 text-right font-mono font-bold text-kz-gold text-lg">
                                            {athlete.points}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

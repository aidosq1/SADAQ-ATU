"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { User } from "lucide-react";

export default function LeadershipPage() {
    const { t, language } = useLanguage();

    const leaders = [
        {
            role_ru: "Президент Федерации",
            role_kk: "Федерация Президенті",
            name_ru: "Ахметов Диас Берикович",
            name_kk: "Ахметов Диас Берікұлы",
            image: "bg-kz-blue", // Placeholder
        },
        {
            role_ru: "Вице-президент",
            role_kk: "Вице-президент",
            name_ru: "Иванов Иван",
            name_kk: "Иванов Иван",
            image: "bg-slate-700",
        },
        {
            role_ru: "Генеральный секретарь",
            role_kk: "Бас хатшы",
            name_ru: "Сарсенова Алия",
            name_kk: "Сарсенова Әлия",
            image: "bg-slate-700",
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">
                {language === "ru" ? "Руководство Федерации" : "Федерация Басшылығы"}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
                {leaders.map((leader, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center group">
                        <div className={`w-48 h-48 rounded-full ${leader.image} mb-6 border-4 border-slate-800 shadow-2xl group-hover:scale-105 transition-transform flex items-center justify-center overflow-hidden relative`}>
                            {/* Decorative gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />

                            {/* Initials */}
                            <span className="text-4xl font-bold text-white/90 drop-shadow-lg font-mono">
                                {leader.name_ru.split(' ').map(n => n[0]).join('')}
                            </span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-kz-gold transition-colors">
                            {language === "ru" ? leader.name_ru : leader.name_kk}
                        </h3>
                        <p className="text-kz-gold font-medium uppercase tracking-widest text-sm opacity-80 group-hover:opacity-100 transition-opacity">
                            {language === "ru" ? leader.role_ru : leader.role_kk}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

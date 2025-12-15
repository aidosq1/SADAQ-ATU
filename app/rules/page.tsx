"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { FileText, Shield, AlertTriangle, Download, ExternalLink, Scale } from "lucide-react";

export default function RulesPage() {
    const { language, t } = useLanguage();

    const waRules = [
        {
            book: 1,
            title_ru: "Книга 1: Конституция и процедуры",
            title_kk: "1-кітап: Конституция және рәсімдер",
            link: "#"
        },
        {
            book: 2,
            title_ru: "Книга 2: Мероприятия",
            title_kk: "2-кітап: Іс-шаралар",
            link: "#"
        },
        {
            book: 3,
            title_ru: "Книга 3: Стрельба по мишеням",
            title_kk: "3-кітап: Нысанаға ату",
            link: "#"
        },
        {
            book: 4,
            title_ru: "Книга 4: Полевая и 3D стрельба",
            title_kk: "4-кітап: Далалық және 3D ату",
            link: "#"
        }
    ];

    const localRules = [
        {
            title_ru: "Положение о проведении Чемпионатов РК",
            title_kk: "ҚР Чемпионаттарын өткізу ережесі",
            size: "2.5 MB"
        },
        {
            title_ru: "Правила безопасности на стрельбище",
            title_kk: "Атыс алаңындағы қауіпсіздік ережелері",
            size: "1.1 MB"
        },
        {
            title_ru: "Кодекс этики спортсмена",
            title_kk: "Спортшының әдеп кодексі",
            size: "0.8 MB"
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    {t("nav.sport.rules")}
                </h1>
                <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                    {language === "ru"
                        ? "Официальные правила и регламенты World Archery и Национальной Федерации."
                        : "World Archery және Ұлттық Федерацияның ресми ережелері мен регламенттері."}
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {/* World Archery Rules Section */}
                <div className="space-y-6">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-kz-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-kz-blue/20">
                            <Scale className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">
                            World Archery Rules
                        </h2>
                    </div>

                    <div className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden">
                        {waRules.map((rule, idx) => (
                            <a
                                key={idx}
                                href={rule.link}
                                className="flex items-center justify-between p-6 border-b border-white/5 hover:bg-white/5 transition-colors group last:border-0"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-kz-gold transition-colors">
                                        <ExternalLink className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
                                            Book {rule.book}
                                        </span>
                                        <h3 className="font-bold text-white group-hover:text-kz-blue transition-colors">
                                            {language === "ru" ? rule.title_ru : rule.title_kk}
                                        </h3>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* National Rules Section */}
                <div className="space-y-6">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-kz-gold rounded-xl flex items-center justify-center text-black shadow-lg shadow-kz-gold/20">
                            <Shield className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">
                            {language === "ru" ? "Национальные правила" : "Ұлттық ережелер"}
                        </h2>
                    </div>

                    <div className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden">
                        {localRules.map((doc, idx) => (
                            <div
                                key={idx}
                                className="flex items-center justify-between p-6 border-b border-white/5 hover:bg-white/5 transition-colors group last:border-0 cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-kz-gold transition-colors">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white group-hover:text-kz-gold transition-colors">
                                            {language === "ru" ? doc.title_ru : doc.title_kk}
                                        </h3>
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                            PDF • {doc.size}
                                        </span>
                                    </div>
                                </div>
                                <Download className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" />
                            </div>
                        ))}
                    </div>

                    {/* Safety Alert */}
                    <div className="mt-8 bg-red-500/10 border border-red-500/20 rounded-2xl p-6 flex items-start gap-4">
                        <AlertTriangle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                        <div>
                            <h3 className="text-red-500 font-bold mb-2">
                                {language === "ru" ? "Техника безопасности" : "Қауіпсіздік техникасы"}
                            </h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                {language === "ru"
                                    ? "Соблюдение правил техники безопасности на стрельбище обязательно для всех спортсменов и тренеров."
                                    : "Атыс алаңындағы қауіпсіздік ережелерін сақтау барлық спортшылар мен жаттықтырушылар үшін міндетті."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

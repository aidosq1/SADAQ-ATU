"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Download, FileText, Shield } from "lucide-react";

export default function DocumentsPage() {
    const { t, language } = useLanguage();

    const sections = [
        {
            title: language === "ru" ? "Руководящие документы" : "Басқарушы құжаттар",
            files: [
                { name: "Устав Федерации - Ред. 2024", size: "2.4 MB" },
                { name: "Свидетельство об аккредитации", size: "1.1 MB" },
                { name: "Антидопинговая политика WADA 2025", size: "3.5 MB" },
                { name: "Стратегия развития до 2028 года", size: "5.1 MB" },
            ]
        },
        {
            title: language === "ru" ? "Правила и Положения" : "Ережелер мен Қағидалар",
            files: [
                { name: "Правила соревнований по Садақ Ату (WA)", size: "5.2 MB" },
                { name: "Положение о Национальной сборной", size: "1.8 MB" },
                { name: "Критерии отбора на ЧМ-2025", size: "0.9 MB" },
                { name: "Регламент присвоения званий", size: "1.2 MB" },
            ]
        },
        {
            title: language === "ru" ? "Протоколы" : "Хаттамалар",
            files: [
                { name: "Итоговый протокол ЧРК 2024 (Астана)", size: "4.1 MB" },
                { name: "Протокол Кубка Федерации (Шымкент)", size: "2.3 MB" },
                { name: "Рейтинг спортсменов 2024", size: "1.5 MB" },
            ]
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-12">
                {t("nav.federation.documents")}
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {sections.map((section, idx) => (
                    <div key={idx} className="bg-slate-900 border border-white/10 rounded-2xl p-6 md:p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-kz-blue/10 rounded-lg flex items-center justify-center text-kz-blue">
                                <Shield className="w-5 h-5" />
                            </div>
                            <h2 className="text-xl font-bold text-white">{section.title}</h2>
                        </div>

                        <div className="space-y-3">
                            {section.files.map((file, fIdx) => (
                                <div
                                    key={fIdx}
                                    className="group flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-xl hover:border-kz-gold/50 hover:bg-white/10 transition-all cursor-pointer"
                                >
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
                                        <div>
                                            <div className="text-slate-200 font-medium group-hover:text-white transition-colors">
                                                {file.name}
                                            </div>
                                            <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">
                                                PDF • {file.size}
                                            </div>
                                        </div>
                                    </div>
                                    <Download className="w-5 h-5 text-slate-600 group-hover:text-kz-gold transition-colors" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

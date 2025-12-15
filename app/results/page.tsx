"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Calendar, ChevronRight, Trophy, FileText, Download } from "lucide-react";

export default function ResultsPage() {
    const { t, language } = useLanguage();

    const results = [
        {
            title_ru: "Чемпионат РК 2024 (Финал)",
            title_kk: "ҚР Чемпионаты 2024 (Финал)",
            date: "12 Oct 2024",
            location: "Astana",
            winner: "Ахметов Д.",
        },
        {
            title_ru: "Grand Prix of Kazakhstan",
            title_kk: "Қазақстан Гран-приі",
            date: "28 Sep 2024",
            location: "Almaty",
            winner: "International",
        },
        {
            title_ru: "Кубок Азии - Этап 2",
            title_kk: "Азия Кубогы - 2 кезең",
            date: "05 Sep 2024",
            location: "Tashkent",
            winner: "Kim A.",
        },
        {
            title_ru: "Молодежное первенство РК",
            title_kk: "ҚР Жастар біріншілігі",
            date: "20 Aug 2024",
            location: "Shymkent",
            winner: "Сарсенов Е.",
        },
        {
            title_ru: "Турнир 'Алтын Садақ'",
            title_kk: "'Алтын Садақ' турнирі",
            date: "15 Jul 2024",
            location: "Turkistan",
            winner: "Жанбырбай Д.",
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-12">
                {language === "ru" ? "Результаты соревнований" : "Жарыс нәтижелері"}
            </h1>

            <div className="space-y-4">
                {results.map((item, idx) => (
                    <div key={idx} className="bg-slate-900 border border-white/10 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-kz-blue transition-colors group">
                        <div className="flex items-center gap-6 w-full md:w-auto">
                            <div className="w-16 h-16 bg-white/5 rounded-lg flex flex-col items-center justify-center text-center shrink-0">
                                <span className="text-slate-400 text-xs font-bold uppercase">{item.date.split(" ")[1]}</span>
                                <span className="text-white text-xl font-bold">{item.date.split(" ")[0]}</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-kz-blue transition-colors">
                                    {language === "ru" ? item.title_ru : item.title_kk}
                                </h3>
                                <div className="flex items-center gap-4 text-sm text-slate-400">
                                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {item.date.split(" ").slice(2)}</span>
                                    <span>•</span>
                                    <span>{item.location}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                            {/* Download Protocol */}
                            <a
                                href="/documents/sample_protocol.pdf"
                                download
                                className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group/link"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <FileText className="w-4 h-4 group-hover/link:text-kz-gold" />
                                <span className="hidden sm:inline">{t("nav.sport.results")}</span>
                            </a>

                            <div className="flex items-center gap-2 text-kz-gold">
                                <Trophy className="w-4 h-4" />
                                <span className="font-bold">{item.winner}</span>
                            </div>
                            <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

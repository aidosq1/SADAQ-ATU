"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { AlertCircle, BookOpen, CheckCircle, ExternalLink } from "lucide-react";

export default function AntidopingPage() {
    const { language } = useLanguage();

    const sections = [
        {
            title_ru: "Запрещенный список 2025",
            title_kk: "2025 жылғы тыйым салынған тізім",
            desc_ru: "Официальный список субстанций и методов, запрещенных WADA.",
            desc_kk: "WADA тыйым салған заттар мен әдістердің ресми тізімі.",
            icon: <AlertCircle className="w-6 h-6 text-red-400" />
        },
        {
            title_ru: "Разрешение на ТИ (TUE)",
            title_kk: "ТИ рұқсаты (TUE)",
            desc_ru: "Порядок оформления разрешения на терапевтическое использование.",
            desc_kk: "Терапиялық қолдануға рұқсатты рәсімдеу тәртіби.",
            icon: <CheckCircle className="w-6 h-6 text-green-400" />
        },
        {
            title_ru: "Образование",
            title_kk: "Білім беру",
            desc_ru: "Онлайн курсы ADEL и антидопинговые семинары.",
            desc_kk: "ADEL онлайн курстары және антидопингтік семинарлар.",
            icon: <BookOpen className="w-6 h-6 text-blue-400" />
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
                    {language === "ru" ? "Антидопинг" : "Антидопинг"}
                </h1>

                <div className="prose prose-invert prose-lg mb-12">
                    <p>
                        {language === "ru"
                            ? "Федерация придерживается принципов чистого спорта и строго соблюдает кодекс WADA. Мы ведем активную работу по предотвращению допинга в спорте."
                            : "Федерация таза спорт қағидаттарын ұстанады және WADA кодексін қатаң сақтайды. Біз спорттағы допингтің алдын алу бойынша белсенді жұмыс жүргіземіз."
                        }
                    </p>
                </div>

                <div className="grid gap-6">
                    {sections.map((section, idx) => (
                        <div key={idx} className="bg-slate-900 border border-white/10 rounded-2xl p-6 flex items-start gap-6 hover:bg-white/5 transition-colors cursor-pointer group">
                            <div className="p-3 bg-white/5 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                                {section.icon}
                            </div>
                            <div className="flex-grow">
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-kz-gold transition-colors">
                                    {language === "ru" ? section.title_ru : section.title_kk}
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    {language === "ru" ? section.desc_ru : section.desc_kk}
                                </p>
                            </div>
                            <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-white" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

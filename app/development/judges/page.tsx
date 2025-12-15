"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Scale, BookOpen, Award, Users } from "lucide-react";

export default function JudgesPage() {
    const { language, t } = useLanguage();

    const categories = [
        {
            titleRu: "Международная категория (WA)",
            titleKk: "Халықаралық санат (WA)",
            descRu: "Судьи высшей квалификации, имеющие право обслуживать Олимпийские игры и Чемпионаты мира.",
            descKk: "Олимпиада ойындары мен Әлем чемпионаттарына қызмет көрсетуге құқығы бар жоғары білікті төрешілер.",
            icon: Award,
            count: "3",
        },
        {
            titleRu: "Национальная категория",
            titleKk: "Ұлттық санат",
            descRu: "Опытные судьи, работающие на Чемпионатах Республики и Кубках РК.",
            descKk: "ҚР Чемпионаттары мен Кубоктарында жұмыс істейтін тәжірибелі төрешілер.",
            icon: Shield,
            count: "12",
        },
        {
            titleRu: "Региональная категория",
            titleKk: "Аймақтық санат",
            descRu: "Судьи, обслуживающие городские и областные соревнования.",
            descKk: "Қалалық және облыстық жарыстарға қызмет көрсететін төрешілер.",
            icon: Users,
            count: "50+",
        },
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    {t("nav.development.judges")}
                </h1>
                <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                    {language === "ru"
                        ? "Честность, объективность и профессионализм — главные принципы судейского корпуса."
                        : "Адалдық, объективтілік және кәсібилік — төрешілер корпусының басты қағидаттары."}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto">
                {categories.map((cat, idx) => {
                    const Icon = cat.icon;
                    return (
                        <div key={idx} className="bg-slate-900 border border-white/10 p-8 rounded-2xl relative overflow-hidden group hover:border-kz-gold/20 transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Icon className="w-24 h-24 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">
                                {language === "ru" ? cat.titleRu : cat.titleKk}
                            </h3>
                            <div className="text-4xl font-bold text-kz-gold mb-4 relative z-10">
                                {cat.count}
                            </div>
                            <p className="text-slate-400 relative z-10">
                                {language === "ru" ? cat.descRu : cat.descKk}
                            </p>
                        </div>
                    )
                })}
            </div>

            {/* Seminars Section */}
            <div className="bg-gradient-to-r from-kz-blue/10 to-transparent rounded-3xl p-8 md:p-12 mb-12 border border-kz-blue/20">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-16 h-16 bg-kz-blue text-white rounded-2xl flex items-center justify-center shrink-0">
                        <BookOpen className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            {language === "ru" ? "Семинары и Аттестация" : "Семинарлар және Аттестаттау"}
                        </h2>
                        <p className="text-slate-300 mb-6 text-lg">
                            {language === "ru"
                                ? "Федерация регулярно проводит семинары для повышения квалификации судей. Ближайший семинар пройдет в Астане перед Чемпионатом РК."
                                : "Федерация төрешілердің біліктілігін арттыру мақсатында жүйелі түрде семинарлар өткізіп тұрады. Алдағы семинар ҚР Чемпионаты алдында Астанада өтеді."}
                        </p>
                        <button className="bg-white text-kz-blue px-6 py-3 rounded-lg font-bold uppercase hover:bg-slate-100 transition-colors">
                            {language === "ru" ? "Записаться на семинар" : "Семинарға жазылу"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Shield(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        </svg>
    )
}

"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Medal, Star, User } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";

function TeamContent() {
    const { t, language } = useLanguage();
    const searchParams = useSearchParams();
    const category = searchParams.get("cat") || "main";

    // Real Data from recent achievements (Paris 2024, World Cups)
    const team = [
        // MAIN TEAM - RECURVE MEN
        {
            id: 1,
            name_ru: "Ильфат Абдуллин",
            name_kk: "Ильфат Абдуллин",
            role: "Recurve Men",
            category: "main",
            image: "bg-blue-900", // Placeholder for real image
            achievements_ru: "Участник ОИ-2020, Лицензия Париж-2024",
            achievements_kk: "ОИ-2020 қатысушысы, Париж-2024 лицензиясы"
        },
        {
            id: 2,
            name_ru: "Александр Еременко",
            name_kk: "Александр Еременко",
            role: "Recurve Men",
            category: "main",
            image: "bg-blue-800",
            achievements_ru: "Командная лицензия Париж-2024",
            achievements_kk: "Париж-2024 командалық лицензиясы"
        },
        {
            id: 3,
            name_ru: "Даулеткельди Жанбырбай",
            name_kk: "Дәулеткелді Жаңбырбай",
            role: "Recurve Men",
            category: "main",
            image: "bg-blue-700",
            achievements_ru: "Командная лицензия Париж-2024",
            achievements_kk: "Париж-2024 командалық лицензиясы"
        },
        // MAIN TEAM - COMPOUND
        {
            id: 4,
            name_ru: "Андрей Тютюн",
            name_kk: "Андрей Тютюн",
            role: "Compound Men",
            category: "main",
            image: "bg-emerald-900",
            achievements_ru: "Золото этапа Кубка Мира",
            achievements_kk: "Әлем Кубогы кезеңінің алтыны"
        },
        {
            id: 5,
            name_ru: "Адель Жехенбинова",
            name_kk: "Адель Жехенбинова",
            role: "Compound Women",
            category: "main",
            image: "bg-purple-900",
            achievements_ru: "Золото этапа Кубка Мира (Mix)",
            achievements_kk: "Әлем Кубогы кезеңінің алтыны (Mix)"
        },
        // U23 (Placeholders/Real upcoming)
        {
            id: 21,
            name_ru: "Санжар Мусаев",
            name_kk: "Санжар Мусаев",
            role: "Recurve Men",
            category: "u23",
            image: "bg-slate-700",
            achievements_ru: "Чемпион Азии среди молодежи",
            achievements_kk: "Жастар арасындағы Азия чемпионы"
        },
        {
            id: 22,
            name_ru: "Роксана Юнусова",
            name_kk: "Роксана Юнусова",
            role: "Compound Women",
            category: "u23",
            image: "bg-pink-900",
            achievements_ru: "Бронза ЧМ",
            achievements_kk: "Әлем чемпионатының қола жүлдегері"
        },
        // COACHES - Redirect or show simplified
        {
            id: 101,
            name_ru: "Б. Избасаров",
            name_kk: "Б. Избасаров",
            role: "Head Coach",
            category: "coaches",
            image: "bg-kz-gold/20",
            achievements_ru: "Главный тренер сборной",
            achievements_kk: "Құраманың бас бапкері"
        },
        {
            id: 102,
            name_ru: "В. Шин",
            name_kk: "В. Шин",
            role: "Senior Coach",
            category: "coaches",
            image: "bg-kz-blue/20",
            achievements_ru: "Старший тренер",
            achievements_kk: "Аға бапкер"
        }
    ];

    const filteredTeam = team.filter(member => {
        if (category === 'coaches') return member.category === 'coaches';
        if (category === 'main') return member.category === 'main';
        return member.category === category;
    });

    // @ts-ignore
    const pageTitle = category === "coaches" ? t("nav.team.coaches") : t(`nav.team.${category}`) || t("nav.team.title");

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-16 text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                    {pageTitle}
                </h1>
                <p className="text-xl text-slate-400">
                    {language === "ru"
                        ? "Гордость нашей страны на международных аренах."
                        : "Халықаралық ареналардағы еліміздің мақтанышы."}
                </p>
                <div className="w-24 h-1 bg-kz-gold mx-auto rounded-full mt-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredTeam.length > 0 ? filteredTeam.map((member) => (
                    <div key={member.id} className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-white/5 hover:border-kz-gold/50 transition-all duration-300 transform hover:-translate-y-2">
                        {/* Image Placeholder */}
                        <div className={`h-80 w-full ${member.image} relative flex items-center justify-center overflow-hidden`}>
                            <User className="w-32 h-32 text-white/20 group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white uppercase border border-white/10">
                                {member.role}
                            </div>
                        </div>

                        <div className="p-6 relative -mt-12 z-10">
                            <div className="bg-slate-800/90 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-xl group-hover:bg-slate-800 transition-colors">
                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-kz-gold transition-colors">
                                    {language === "ru" ? member.name_ru : member.name_kk}
                                </h3>

                                <div className="flex items-center gap-2 mt-4 text-slate-300 text-sm">
                                    <Medal className="w-5 h-5 text-kz-gold shrink-0" />
                                    <span className="font-medium">
                                        {language === "ru" ? member.achievements_ru : member.achievements_kk}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-500 border border-dashed border-white/10 rounded-3xl bg-white/5 mx-auto w-full">
                        <User className="w-16 h-16 mb-4 opacity-50" />
                        <p className="text-xl">
                            {language === "ru" ? "Список формируется" : "Тізім жасақталуда"}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function TeamPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>}>
            <TeamContent />
        </Suspense>
    );
}

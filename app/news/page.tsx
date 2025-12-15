"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight, Clock, Tag } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Sidebar } from "@/components/Sidebar";

export default function NewsPage() {
    const { t, language } = useLanguage();

    // Mock Data with Bilingual Support
    const newsData = {
        ru: [
            {
                id: 1,
                title: "Итоги чемпионата Азии 2024",
                date: "10 Октября, 2024",
                category: "Турниры",
                image: "bg-blue-900",
                excerpt: "Сборная Казахстана завоевала 3 золотых медали, показав лучший результат в истории.",
            },
            {
                id: 2,
                title: "Новые правила отбора в национальную сборную",
                date: "05 Октября, 2024",
                category: "Официально",
                image: "bg-slate-800",
                excerpt: "С 2025 года вводятся новые нормативы для кандидатов в мастера спорта.",
            },
            {
                id: 3,
                title: "Мастер-класс от олимпийского чемпиона",
                date: "28 Сентября, 2024",
                category: "Мероприятия",
                image: "bg-amber-900",
                excerpt: "В Алматы прошел открытый урок для юных лучников.",
            },
            {
                id: 4,
                title: "Открытие нового комплекса в Шымкенте",
                date: "15 Сентября, 2024",
                category: "Развитие",
                image: "bg-emerald-900",
                excerpt: "Современный лукодром сможет принимать международные соревнования.",
            },
        ],
        kk: [
            {
                id: 1,
                title: "Азия чемпионаты 2024 қорытындысы",
                date: "10 Қазан, 2024",
                category: "Турнирлер",
                image: "bg-blue-900",
                excerpt: "Қазақстан құрамасы тарих көрсеткіштері бойынша ең үздік нәтиже көрсетіп, 3 алтын медаль жеңіп алды.",
            },
            {
                id: 2,
                title: "Ұлттық құрамаға іріктеудің жаңа ережелері",
                date: "05 Қазан, 2024",
                category: "Ресми",
                image: "bg-slate-800",
                excerpt: "2025 жылдан бастап спорт шеберлігіне үміткерлер үшін жаңа нормативтер енгізіледі.",
            },
            {
                id: 3,
                title: "Олимпиада чемпионынан шеберлік сабағы",
                date: "28 Қыркүйек, 2024",
                category: "Іс-шаралар",
                image: "bg-amber-900",
                excerpt: "Алматыда жас садақшылар үшін ашық сабақ өтті.",
            },
            {
                id: 4,
                title: "Шымкентте жаңа кешеннің ашылуы",
                date: "15 Қыркүйек, 2024",
                category: "Даму",
                image: "bg-emerald-900",
                excerpt: "Заманауи садақ ату алаңы халықаралық жарыстарды қабылдай алады.",
            },
        ]
    };

    const currentNews = newsData[language] || newsData.ru;

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-12 text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                    {t("newsPage.title")} <span className="text-kz-blue">{t("newsPage.subtitle")}</span>
                </h1>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    {t("newsPage.description")}
                </p>
            </div>

            {/* Main Layout */}
            <div className="flex flex-col lg:flex-row gap-12">

                {/* Sidebar (Filters) */}
                <div className="lg:w-1/4 space-y-8">
                    <Sidebar />
                </div>

                {/* News Grid */}
                <div className="lg:w-3/4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {currentNews.map((item, index) => (
                            <Link
                                href={`/news/${item.id}`}
                                key={index}
                                className="group bg-slate-900 rounded-2xl overflow-hidden border border-white/10 hover:border-kz-gold/50 transition-all hover:transform hover:-translate-y-1 hover:shadow-2xl flex flex-col"
                            >
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src="/news-placeholder.png"
                                        alt="News thumbnail"
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80" />
                                    <div className="absolute bottom-4 left-4">
                                        <span className="bg-kz-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                            {item.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="flex items-center gap-4 text-xs text-slate-400 font-bold uppercase tracking-wider mb-3">
                                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-kz-gold" /> {item.date}</span>
                                        <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-kz-gold" /> 5 мин</span>
                                    </div>

                                    <h2 className="text-xl font-bold text-white mb-3 group-hover:text-kz-gold transition-colors line-clamp-2">
                                        {item.title}
                                    </h2>

                                    <p className="text-slate-400 text-sm line-clamp-3 mb-6 flex-grow">
                                        {item.excerpt}
                                    </p>

                                    <div className="flex items-center text-kz-gold font-bold text-sm group-hover:gap-2 transition-all">
                                        {t("newsPage.readMore")} <ArrowRight className="w-4 h-4 ml-1" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

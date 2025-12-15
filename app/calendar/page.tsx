"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Calendar as CalendarIcon, MapPin, Trophy, FileText, UserPlus } from "lucide-react";

export default function CalendarPage() {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

    interface Event {
        id: number;
        month: number;
        day: string;
        year: number;
        title?: string;
        title_ru: string;
        title_kk: string;
        location: string;
        status: 'upcoming' | 'ongoing' | 'completed';
        protocolUrl?: string;
        registrationUrl?: string;
    }

    const events: Event[] = [
        {
            id: 1,
            month: 9, // October (0-indexed)
            day: "10-15",
            year: 2024,
            title: language === "ru" ? "Чемпионат Азии по стрельбе из лука" : "Садақ атудан Азия чемпионаты", // Hallmark event
            title_ru: "Чемпионат Азии по стрельбе из лука",
            title_kk: "Садақ атудан Азия чемпионаты",
            location: language === "ru" ? "Астана" : "Астана",
            status: "completed",
            protocolUrl: "/protocols/championship_2024.pdf"
        },
        {
            id: 2,
            month: 10,
            day: "20-25",
            year: 2024,
            title_ru: "Кубок Федерации",
            title_kk: "Федерация кубогы",
            location: language === "ru" ? "Алматы" : "Алматы",
            status: "upcoming",
            registrationUrl: "/join"
        },
        {
            id: 3,
            month: 11,
            day: "05-10",
            year: 2024,
            title_ru: "Молодежный турнир 'Жас Мерген'",
            title_kk: "'Жас Мерген' жастар турнирі",
            location: language === "ru" ? "Шымкент" : "Шымкент",
            status: "upcoming"
        }
    ];

    const upcomingEvents = events.filter(e => e.status === 'upcoming');
    const pastEvents = events.filter(e => e.status === 'completed');

    const displayedEvents = activeTab === 'upcoming' ? upcomingEvents : pastEvents;

    const getStatusText = (status: string) => {
        // @ts-ignore
        return t(`calendar.status.${status}`);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "completed": return "bg-slate-500/20 text-slate-400 border-slate-500/30";
            case "ongoing": return "bg-green-500/20 text-green-400 border-green-500/30";
            default: return "bg-kz-blue/20 text-kz-blue border-kz-blue/30";
        }
    };

    // @ts-ignore
    const getMonthName = (index) => {
        // @ts-ignore
        const months = t("calendar.months");
        if (Array.isArray(months)) return months[index];
        return "";
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                    {t("calendar.title")}
                </h1>
                <p className="text-xl text-slate-400">{t("calendar.subtitle")}</p>
                <div className="w-24 h-1 bg-kz-gold mx-auto rounded-full mt-6" />
            </div>

            {/* Tabs */}
            <div className="flex justify-center mb-12">
                <div className="bg-slate-900 border border-white/10 p-1 rounded-xl flex items-center gap-1">
                    <button
                        onClick={() => setActiveTab('upcoming')}
                        className={`px-8 py-3 rounded-lg font-bold transition-all duration-300 ${activeTab === 'upcoming' ? 'bg-kz-blue text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    >
                        {language === "ru" ? "Предстоящие" : "Алдағы"}
                    </button>
                    <button
                        onClick={() => setActiveTab('past')}
                        className={`px-8 py-3 rounded-lg font-bold transition-all duration-300 ${activeTab === 'past' ? 'bg-kz-blue text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    >
                        {language === "ru" ? "Прошедшие" : "Өткен"}
                    </button>
                </div>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
                {displayedEvents.length > 0 ? (
                    displayedEvents.map((event) => (
                        <div
                            key={event.id}
                            className="bg-slate-900 border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 hover:border-kz-blue/50 transition-colors group"
                        >
                            {/* Date Box */}
                            <div className="w-full md:w-24 h-24 bg-white/5 rounded-xl flex flex-col items-center justify-center border border-white/5 group-hover:bg-white/10 transition-colors">
                                <span className="text-2xl font-black text-white">{event.day}</span>
                                <span className="text-xs uppercase text-slate-400 font-bold tracking-wider">
                                    {getMonthName(event.month)}
                                </span>
                                <span className="text-xs text-slate-500">{event.year}</span>
                            </div>

                            {/* Event Details */}
                            <div className="flex-grow text-center md:text-left space-y-2">
                                <h3 className="text-xl md:text-2xl font-bold text-white">
                                    {language === "ru" ? event.title_ru : event.title_kk}
                                </h3>
                                <div className="flex flex-col md:flex-row items-center gap-4 text-slate-400 text-sm">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="w-4 h-4 text-kz-gold" />
                                        <span>{event.location}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Trophy className="w-4 h-4 text-kz-gold" />
                                        <span>{t("newsPage.categories.tournaments")}</span>
                                    </div>
                                </div>

                                {event.status === 'completed' && (
                                    <div className="pt-2">
                                        <a
                                            href={event.protocolUrl || "#"}
                                            download
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-bold text-kz-blue hover:text-white transition-colors bg-kz-blue/10 hover:bg-kz-blue px-4 py-2 rounded-lg"
                                        >
                                            <FileText className="w-4 h-4" />
                                            {language === "ru" ? "Протокол" : "Хаттама"}
                                        </a>
                                    </div>
                                )}
                                {event.status === 'upcoming' && (
                                    <div className="pt-2">
                                        <a
                                            href={event.registrationUrl || "/join"}
                                            className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-black transition-colors bg-kz-gold hover:bg-white px-4 py-2 rounded-lg shadow-lg shadow-kz-gold/20"
                                        >
                                            <UserPlus className="w-4 h-4" />
                                            {language === "ru" ? "Подать заявку" : "Өтінім беру"}
                                        </a>
                                    </div>
                                )}
                            </div>

                            {/* Status */}
                            <div className={`px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider ${getStatusColor(event.status)}`}>
                                {getStatusText(event.status)}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-white/5">
                        <CalendarIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">
                            {language === "ru" ? "Турниров пока нет" : "Турнирлер әзірге жоқ"}
                        </h3>
                        <p className="text-slate-400">
                            {language === "ru" ? "В этом разделе пока пусто" : "Бұл бөлім әзірге бос"}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

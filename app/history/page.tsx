"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Clock, Scroll, Target, Trophy, Award, Calendar } from "lucide-react";
import Image from "next/image";

export default function HistoryPage() {
    const { language } = useLanguage();

    const timelineEvents = [
        {
            year: "Bronze Age",
            yearKk: "Қола дәуірі",
            titleRu: "Древние корни",
            titleKk: "Ежелгі тамырлар",
            descRu: "История стрельбы из лука в Казахстане уходит корнями в глубокую древность. Наскальные рисунки и археологические находки подтверждают, что лук был неотъемлемой частью культуры кочевников на протяжении тысячелетий.",
            descKk: "Қазақстандағы садақ ату тарихы терең ежелгі заманға бастау алады. Жартастағы суреттер мен археологиялық олжалар садақтың мыңдаған жылдар бойы еуразиялық көшпенділер мәдениетінің ажырамас бөлігі болғанын растайды.",
            icon: Scroll,
        },
        {
            year: "1992",
            yearKk: "1992",
            titleRu: "Мировое признание",
            titleKk: "Әлемдік мойындау",
            descRu: "После обретения независимости, стрельба из лука в Казахстане получила новый импульс. В 1992 году наша страна официально стала членом международной федерации World Archery.",
            descKk: "Тәуелсіздік алғаннан кейін Қазақстандағы садақ ату жаңа серпін алды. 1992 жылы біздің еліміз ресми түрде World Archery халықаралық федерациясының мүшесі болды.",
            icon: Calendar,
        },
        {
            year: "1996",
            yearKk: "1996",
            titleRu: "Успех в Атланте",
            titleKk: "Атлантадағы жетістік",
            descRu: "На Олимпийских играх в Атланте женская сборная Казахстана сотворила сенсацию, победив фаворитов — сборную США. Это стало громкой заявкой о себе на мировой арене.",
            descKk: "Атлантадағы Олимпиада ойындарында Қазақстанның әйелдер құрамасы АҚШ құрамасын жеңіп, сенсация жасады. Бұл әлемдік аренада өзімізді танытудың жарқын көрінісі болды.",
            icon: Trophy,
        },
        {
            year: "2004",
            yearKk: "2004",
            titleRu: "Основание Федерации",
            titleKk: "Федерацияның құрылуы",
            descRu: "Официально зарегистрирована 'Национальная Федерация стрельбы из лука Республики Казахстан', объединившая усилия тренеров и спортсменов со всей страны.",
            descKk: "'Қазақстан Республикасының Ұлттық садақ ату федерациясы' ресми түрде тіркеліп, бүкіл еліміздің жаттықтырушылары мен спортшыларының күш-жігерін біріктірді.",
            icon: Target,
        },
        {
            year: "2023-2024",
            yearKk: "2023-2024",
            titleRu: "Путь в Париж & Золото Кубка Мира",
            titleKk: "Парижге жол & Әлем Кубогының алтыны",
            descRu: "Мужская сборная (Ильфат Абдуллин, Александр Еременко, Даулеткельди Жанбырбай) завоевала олимпийские лицензии в Париж-2024. Адель Жехенбинова и Андрей Тютюн выиграли историческое золото Кубка Мира в миксте.",
            descKk: "Ерлер құрамасы (Ильфат Абдуллин, Александр Еременко, Дәулеткелді Жаңбырбай) Париж-2024 олимпиадалық лицензияларын жеңіп алды. Адель Жехенбинова мен Андрей Тютюн миксте Әлем Кубогының тарихи алтынын иеленді.",
            icon: Award,
        },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white pb-20">
            {/* Hero Banner for History */}
            <div className="relative py-24 mb-12 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-kz-blue/20 to-kz-gold/10" />
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-kz-gold/10 rounded-full blur-3xl opacity-50" />

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                        {language === "ru" ? "Наша История" : "Біздің Тарихымыз"}
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        {language === "ru"
                            ? "От наследия Великой Степи до пьедесталов мировых первенств. Путь длиною в тысячелетия."
                            : "Ұлы Дала мұрасынан әлемдік біріншіліктердің тұғырына дейін. Мыңжылдықтарға созылған жол."}
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-5xl">
                <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">

                    {timelineEvents.map((event, index) => {
                        const Icon = event.icon;
                        return (
                            <div
                                key={index}
                                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                            >
                                {/* Icon Marker */}
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-slate-900 group-hover:bg-kz-gold group-hover:border-kz-gold transition-colors shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(0,0,0,0.5)] z-10 group-hover:shadow-[0_0_20px_rgba(253,185,19,0.4)]">
                                    <Icon className="w-5 h-5 text-slate-400 group-hover:text-black transition-colors" />
                                </div>

                                {/* Content Card */}
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-kz-gold/30 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-bold text-kz-gold text-lg">
                                            {language === "ru" ? event.year : event.yearKk}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-xl text-white mb-2">
                                        {language === "ru" ? event.titleRu : event.titleKk}
                                    </h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        {language === "ru" ? event.descRu : event.descKk}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

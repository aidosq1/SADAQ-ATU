"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { User, Award, Star, Shield } from "lucide-react";

export default function CoachesPage() {
    const { language, t } = useLanguage();

    const coaches = [
        {
            name: "B. Izbasarov",
            nameKk: "Б. Избасаров",
            roleRu: "Главный тренер Национальной сборной",
            roleKk: "Ұлттық құраманың бас бапкері",
            descRu: "Руководит подготовкой сборной к международным стартам, включая Олимпийские игры.",
            descKk: "Құраманы халықаралық жарыстарға, соның ішінде Олимпиада ойындарына дайындауға жетекшілік етеді.",
            icon: Shield,
            color: "text-kz-gold",
            bgColor: "bg-kz-gold/10",
            borderColor: "border-kz-gold/20"
        },
        {
            name: "V. Shin",
            nameKk: "В. Шин",
            roleRu: "Старший тренер",
            roleKk: "Аға бапкер",
            descRu: "Ветеран спорта, участник Олимпийских игр. Отвечает за техническую подготовку лучников.",
            descKk: "Спорт ардагері, Олимпиада ойындарының қатысушысы. Садақшылардың техникалық дайындығына жауап береді.",
            icon: Star,
            color: "text-kz-blue",
            bgColor: "bg-kz-blue/10",
            borderColor: "border-kz-blue/20"
        },
        {
            name: "Eldos Badashev",
            nameKk: "Елдос Бадашев",
            roleRu: "Главный тренер по Жамбы ату",
            roleKk: "Жамбы атудан бас бапкер",
            descRu: "Развивает национальный вид спорта — стрельбу из лука верхом на лошади.",
            descKk: "Ұлттық спорт түрі — ат үстінде садақ атуды дамытушы.",
            icon: Award,
            color: "text-green-500",
            bgColor: "bg-green-500/10",
            borderColor: "border-green-500/20"
        },
        {
            name: "Azhar Toleukanova",
            nameKk: "Ажар Төлеуқанова",
            roleRu: "Тренер по традиционной стрельбе",
            roleKk: "Дәстүрлі садақ ату бапкері",
            descRu: "Чемпионка мира, основатель федерации традиционной стрельбы в ВКО.",
            descKk: "Әлем чемпионы, ШҚО-дағы дәстүрлі садақ ату федерациясының негізін қалаушы.",
            icon: User,
            color: "text-purple-400",
            bgColor: "bg-purple-400/10",
            borderColor: "border-purple-400/20"
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    {t("nav.development.coaches")}
                </h1>
                <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                    {language === "ru"
                        ? "Элита тренерского штаба Казахстана. Люди, воспитывающие чемпионов."
                        : "Қазақстанның бапкерлер құрамының элитасы. Чемпиондарды тәрбиелейтін тұлғалар."}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {coaches.map((coach, index) => {
                    const Icon = coach.icon;
                    return (
                        <div key={index} className={`relative group p-8 rounded-2xl border ${coach.borderColor} ${coach.bgColor} hover:bg-slate-800 transition-all duration-300`}>
                            <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition-opacity">
                                <Icon className={`w-12 h-12 ${coach.color}`} />
                            </div>

                            <div className="flex items-center gap-4 mb-6 relative">
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold ${coach.bgColor} ${coach.color}`}>
                                    {coach.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white group-hover:text-kz-gold transition-colors">
                                        {language === "ru" ? coach.name : coach.nameKk}
                                    </h3>
                                    <p className={`text-sm font-bold uppercase tracking-wider ${coach.color} opacity-80`}>
                                        {language === "ru" ? coach.roleRu : coach.roleKk}
                                    </p>
                                </div>
                            </div>

                            <p className="text-slate-300 leading-relaxed relative z-10">
                                {language === "ru" ? coach.descRu : coach.descKk}
                            </p>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}

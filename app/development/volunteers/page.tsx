"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Heart, HandHeart, Users, CalendarCheck } from "lucide-react";

export default function VolunteersPage() {
    const { language, t } = useLanguage();

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    {t("nav.development.volunteers")}
                </h1>
                <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
                    {language === "ru"
                        ? "Стань частью нашей команды! Волонтеры — это душа каждого турнира. Мы приглашаем энергичных людей."
                        : "Біздің команданың бір бөлігі бол! Еріктілер — әр турнирдің жаны. Біз жігерлі адамдарды шақырамыз."}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 hover:border-kz-blue transition-colors group">
                    <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center text-green-500 mb-6 group-hover:scale-110 transition-transform">
                        <HandHeart className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                        {language === "ru" ? "Регистрация волонтера" : "Еріктіні тіркеу"}
                    </h3>
                    <p className="text-slate-400 mb-6">
                        {language === "ru"
                            ? "Заполни анкету и присоединяйся к организации крупнейших республиканских турниров."
                            : "Сауалнаманы толтырып, ірі республикалық турнирлерді ұйымдастыруға қосылыңыз."}
                    </p>
                    <button className="bg-kz-gold text-black px-6 py-2 rounded-lg font-bold uppercase text-sm hover:bg-white transition-colors">
                        {t("join")}
                    </button>
                </div>

                <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 hover:border-kz-blue transition-colors group">
                    <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center text-green-500 mb-6 group-hover:scale-110 transition-transform">
                        <Users className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                        {language === "ru" ? "Наше сообщество" : "Біздің қауымдастық"}
                    </h3>
                    <p className="text-slate-400 mb-6">
                        {language === "ru"
                            ? "Истории успеха наших волонтеров, фотоотчеты и встречи."
                            : "Біздің еріктілердің жетістік тарихтары, фотоесептер және кездесулер."}
                    </p>
                    <button className="text-kz-gold font-bold uppercase text-sm hover:text-white transition-colors">
                        {t("readMore")} →
                    </button>
                </div>
            </div>
        </div>
    );
}

"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function PrivacyPage() {
    const { language } = useLanguage();

    return (
        <div className="container mx-auto px-4 py-12 text-slate-300">
            <h1 className="text-3xl font-bold text-white mb-8">
                {language === "ru" ? "Политика конфиденциальности" : "Құпиялылық саясаты"}
            </h1>
            <div className="space-y-4 max-w-4xl bg-slate-900 p-8 rounded-xl border border-white/10">
                <p>
                    {language === "ru"
                        ? "Данный веб-сайт уважает ваше право на конфиденциальность. Мы собираем только те данные, которые необходимы для функционирования сайта и улучшения пользовательского опыта."
                        : "Бұл веб-сайт сіздің құпиялылық құқығыңызды құрметтейді. Біз тек сайттың жұмыс істеуіне және пайдаланушы тәжірибесін жақсартуға қажетті деректерді жинаймыз."}
                </p>
                <p>
                    {language === "ru"
                        ? "Все персональные данные, введенные в формы регистрации и контактов, используются исключительно для целей обработки ваших запросов и не передаются третьим лицам без вашего согласия."
                        : "Тіркеу және байланыс нысандарына енгізілген барлық дербес деректер тек сіздің сұрауларыңызды өңдеу мақсатында пайдаланылады және сіздің келісіміңізсіз үшінші тұлғаларға берілмейді."}
                </p>
                <div className="pt-4 border-t border-white/10 mt-4">
                    <p className="text-sm text-slate-500">Last updated: 12.12.2025</p>
                </div>
            </div>
        </div>
    );
}

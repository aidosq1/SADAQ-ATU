"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Shield, Check, ArrowRight } from "lucide-react";

export default function LicensePage() {
    const { t, language } = useLanguage();

    const benefits = [
        language === "ru" ? "Участие в официальных турнирах" : "Ресми турнирлерге қатысу",
        language === "ru" ? "Присвоение спортивных разрядов" : "Спорттық разрядтарды алу",
        language === "ru" ? "Страхование от несчастных случаев" : "Жазатайым оқиғалардан сақтандыру",
        language === "ru" ? "Доступ к базе данных атлетов" : "Атлеттер дерекқорына қолжетімділік",
    ];

    const [isSubmitted, setIsSubmitted] = require("react").useState(false);

    const handleSubmit = (e: any) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000);
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                {/* Header and Left Column ... (keep existing) */}

                {/* Registration Form (Mock) */}
                <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 h-fit">
                    <h3 className="text-2xl font-bold text-white mb-6">
                        {language === "ru" ? "Регистрация" : "Тіркелу"}
                    </h3>
                    {isSubmitted ? (
                        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-6 text-center animate-in fade-in zoom-in duration-300">
                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Check className="w-8 h-8 text-green-500" />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-2">
                                {language === "ru" ? "Заявка отправлена!" : "Өтінім жіберілді!"}
                            </h4>
                            <p className="text-slate-400">
                                {language === "ru"
                                    ? "Мы свяжемся с вами для подтверждения."
                                    : "Растау үшін сізбен хабарласамыз."}
                            </p>
                        </div>
                    ) : (
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">{language === "ru" ? "ИИН" : "ЖСН"}</label>
                                <input required type="text" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white focus:border-kz-blue outline-hidden transition-colors" placeholder={language === "ru" ? "Введите ИИН" : "ЖСН енгізіңіз"} />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">{language === "ru" ? "ФИО" : "Аты-жөні"}</label>
                                <input required type="text" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white focus:border-kz-blue outline-hidden transition-colors" placeholder={language === "ru" ? "Введите ФИО" : "Аты-жөніңізді енгізіңіз"} />
                            </div>
                            <button type="submit" className="w-full bg-kz-blue text-white font-bold py-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,163,224,0.3)] hover:shadow-[0_0_30px_rgba(0,163,224,0.5)]">
                                {language === "ru" ? "Перейти к оплате" : "Төлемге өту"}
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}

"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function AboutPage() {
    const { t } = useLanguage();

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-16 text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                    {t("home.aboutTitle")}
                </h1>
                <div className="w-32 h-1.5 bg-kz-gold mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
                <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
                    <h2 className="text-3xl font-bold text-white">Миссия и ценности</h2>
                    <p>
                        {t("home.aboutDesc1")}
                    </p>
                    <p>
                        {t("home.aboutDesc2")}
                    </p>
                    <ul className="space-y-4 mt-8">
                        <li className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-white/5">
                            <div className="w-10 h-10 bg-kz-blue/20 rounded-full flex items-center justify-center text-kz-blue font-bold text-xl">1</div>
                            <div>
                                <strong className="block text-white">Возрождение традиций</strong>
                                <span className="text-sm text-slate-400">Сохранение искусства Садақ ату</span>
                            </div>
                        </li>
                        <li className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-white/5">
                            <div className="w-10 h-10 bg-kz-blue/20 rounded-full flex items-center justify-center text-kz-blue font-bold text-xl">2</div>
                            <div>
                                <strong className="block text-white">Высокие достижения</strong>
                                <span className="text-sm text-slate-400">Подготовка спортсменов мирового уровня</span>
                            </div>
                        </li>
                    </ul>
                </div>

                <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-slate-800 border border-white/10 shadow-2xl">
                    <div className="absolute inset-0 flex items-center justify-center text-slate-600">
                        [Фотография Президента Федерации / Команды]
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-kz-blue rounded-3xl p-12 text-center text-white mb-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <div className="text-5xl font-black mb-2">12</div>
                        <div className="text-blue-100 font-medium">Региональных филиалов</div>
                    </div>
                    <div>
                        <div className="text-5xl font-black mb-2">1500+</div>
                        <div className="text-blue-100 font-medium">Активных спортсменов</div>
                    </div>
                    <div>
                        <div className="text-5xl font-black mb-2">45</div>
                        <div className="text-blue-100 font-medium">Тренеров</div>
                    </div>
                    <div>
                        <div className="text-5xl font-black mb-2">6</div>
                        <div className="text-blue-100 font-medium">Олимпийских лицензий</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

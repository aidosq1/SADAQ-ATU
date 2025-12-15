"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Camera, Play } from "lucide-react";

export default function GalleryPage() {
    const { language } = useLanguage();

    const albums = [
        { title_ru: "Чемпионат Азии 2024", title_kk: "Азия Чемпионаты 2024", type: "photo", count: 24, color: "from-blue-500 to-purple-600" },
        { title_ru: "Тренировочные сборы", title_kk: "Оқу-жаттығу жиындары", type: "video", count: 1, color: "from-emerald-500 to-teal-600" },
        { title_ru: "Церемония награждения", title_kk: "Марапаттау рәсімі", type: "photo", count: 15, color: "from-orange-500 to-red-600" },
        { title_ru: "Кубок Федерации", title_kk: "Федерация Кубогы", type: "photo", count: 42, color: "from-cyan-500 to-blue-600" },
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-12">
                {language === "ru" ? "Галерея" : "Галерея"}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {albums.map((album, idx) => (
                    <div key={idx} className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer">
                        {/* Background Placeholder */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${album.color} opacity-80 group-hover:scale-110 transition-transform duration-700`} />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />

                        {/* Content */}
                        <div className="absolute inset-0 p-6 flex flex-col justify-end">
                            <div className="flex items-center justify-between mb-2">
                                <span className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white uppercase flex items-center gap-2">
                                    {album.type === "photo" ? <Camera className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                                    {album.type === "photo" ? (language === "ru" ? "Фото" : "Фото") : (language === "ru" ? "Видео" : "Видео")}
                                </span>
                                {album.type === "photo" && (
                                    <span className="text-white/80 text-sm font-medium">{album.count}</span>
                                )}
                            </div>
                            <h3 className="text-xl font-bold text-white group-hover:underline decoration-kz-gold underline-offset-4">
                                {language === "ru" ? album.title_ru : album.title_kk}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

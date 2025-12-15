"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useState, useEffect } from "react";

export function Hero() {
    const { t, language } = useLanguage();
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            image: "/hero-1.png",
            title_ru: "Стрельба из лука",
            title_kk: "Садақ ату",
            subtitle_ru: "Традиции и Современность",
            subtitle_kk: "Дәстүр мен Заманауилық",
            desc_ru: "Развиваем национальный спорт, воспитываем чемпионов и сохраняем наследие предков.",
            desc_kk: "Ұлттық спортты дамытып, чемпиондарды тәрбиелеп, ата-баба мұрасын сақтаймыз."
        },
        {
            image: "/hero-2.png",
            title_ru: "Чемпионат Азии 2024",
            title_kk: "Азия Чемпионаты 2024",
            subtitle_ru: "Победа наших спортсменов",
            subtitle_kk: "Спортшыларымыздың жеңісі",
            desc_ru: "Сборная Казахстана завоевала 5 золотых медалей на прошедшем турнире.",
            desc_kk: "Қазақстан құрамасы өткен турнирде 5 алтын медаль жеңіп алды."
        },
        {
            image: "/hero-3.png",
            title_ru: "Присоединяйся к нам",
            title_kk: "Бізге қосыл",
            subtitle_ru: "Стань частью команды",
            subtitle_kk: "Команданың бір бөлігі бол",
            desc_ru: "Открыт набор в секции для детей и молодежи во всех регионах страны.",
            desc_kk: "Еліміздің барлық өңірлерінде балалар мен жастарға арналған секцияларға қабылдау ашық."
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const slide = slides[currentSlide];

    return (
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-slate-950">
            {/* Animated Background */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] ease-linear scale-105"
                        style={{ backgroundImage: `url(${slide.image})` }}
                    />
                    <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]" />
                </motion.div>
            </AnimatePresence>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-2 px-4 rounded-full bg-kz-gold/10 border border-kz-gold/20 text-kz-gold text-sm font-bold uppercase tracking-widest mb-8 backdrop-blur-sm">
                            {language === 'ru' ? slide.title_ru : slide.title_kk}
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-6 leading-tight max-w-5xl mx-auto">
                            {language === 'ru' ? slide.subtitle_ru : slide.subtitle_kk}
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                            {language === 'ru' ? slide.desc_ru : slide.desc_kk}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">


                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Slider Indicators */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === idx ? "bg-kz-gold w-8" : "bg-white/20 hover:bg-white/40"
                            }`}
                    />
                ))}
            </div>

            {/* Ornament Strip Bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-repeat-x opacity-30" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='20' viewBox='0 0 40 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0c5 0 8 4 10 5s5-3 10-3v2c-5 0-8 4-10 6s-5-2-10-2-7 4-10 2-8-6-10-6V2c5 0 8 3 10 3s5-5 10-5z' fill='%23FDB913' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
            }} />
        </section>
    );
}

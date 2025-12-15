"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Calendar, ChevronLeft, Clock, Share2, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function SingleNewsPage() {
    const { t, language } = useLanguage();
    const params = useParams();

    // Mock Article Data (simulating a database fetch)
    const article = {
        title_ru: "Сборная Казахстана завоевала 5 золотых медалей на Чемпионате Азии",
        title_kk: "Қазақстан құрамасы Азия Чемпионатында 5 алтын медаль жеңіп алды",
        date: "12 Oct 2024",
        category: "Tournament",
        content_ru: `
            <p class="mb-4">В Бангкоке завершился Чемпионат Азии по стрельбе из лука, где наши спортсмены показали выдающийся результат. Национальная сборная Казахстана продемонстрировала высокий уровень подготовки и волю к победе.</p>
            <p class="mb-4">В финальных состязаниях наши лучники одолели соперников из Южной Кореи и Китая, что стало настоящей сенсацией турнира. Главный тренер сборной отметил, что этот успех — результат многолетней работы и поддержки Федерации.</p>
            <h3 class="text-2xl font-bold text-white mt-8 mb-4">Ключевые моменты</h3>
            <ul class="list-disc pl-6 space-y-2 mb-6">
                <li>Золото в командном зачете (мужчины)</li>
                <li>Золото в индивидуальном зачете (женщины)</li>
                <li>Рекорд Азии в дисциплине "Компаунд"</li>
            </ul>
        `,
        content_kk: `
            <p class="mb-4">Бангкокта садақ атудан Азия чемпионаты аяқталды, онда біздің спортшылар тамаша нәтиже көрсетті. Қазақстан ұлттық құрамасы жоғары дайындық деңгейін және жеңіске деген жігерін паш етті.</p>
            <p class="mb-4">Финалдық сайыстарда біздің мергендер Оңтүстік Корея мен Қытайдан келген қарсыластарын жеңді, бұл турнирдің нағыз сенсациясы болды. Құраманың бас бапкері бұл жетістік — Федерацияның қолдауы мен көпжылдық еңбектің нәтижесі екенін атап өтті.</p>
        `
    };

    const relatedNews = [
        { id: 2, title_ru: "Отбор в национальную сборную", title_kk: "Ұлттық құрамаға іріктеу", date: "10 Oct 2024" },
        { id: 3, title_ru: "Новые правила соревнований 2025", title_kk: "2025 жылғы жарыс ережелері", date: "05 Oct 2024" }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <Link href="/news" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
                <ChevronLeft className="w-4 h-4" />
                {language === "ru" ? "Назад к новостям" : "Жаңалықтарға оралу"}
            </Link>

            <article className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <span className="bg-kz-blue text-white text-sm font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                        {article.category}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        {language === "ru" ? article.title_ru : article.title_kk}
                    </h1>
                    <div className="flex items-center gap-6 text-slate-400 text-sm">
                        <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {article.date}</span>
                        <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> 5 мин</span>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="relative h-[400px] rounded-2xl overflow-hidden mb-12 group">
                    <Image
                        src="/news-placeholder.png"
                        alt="Article hero"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                </div>

                {/* Content */}
                <div
                    className="prose prose-lg prose-invert max-w-none mb-12 text-slate-300"
                    dangerouslySetInnerHTML={{ __html: language === "ru" ? article.content_ru : article.content_kk }}
                />

                {/* Tags & Share */}
                <div className="border-t border-b border-white/10 py-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2">
                        <Tag className="w-5 h-5 text-kz-gold" />
                        <span className="text-white font-bold">Теги:</span>
                        <div className="flex gap-2">
                            <span className="bg-white/5 px-3 py-1 rounded text-sm text-slate-300 hover:text-white cursor-pointer transition-colors">#Archery</span>
                            <span className="bg-white/5 px-3 py-1 rounded text-sm text-slate-300 hover:text-white cursor-pointer transition-colors">#TeamKZ</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-white font-bold mr-2">Поделиться:</span>
                        <button className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform">
                            <Share2 className="w-5 h-5" />
                        </button>
                        <button className="w-10 h-10 rounded-full bg-[#0088cc] text-white flex items-center justify-center hover:scale-110 transition-transform">
                            <Share2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Related News */}
                <div>
                    <h3 className="text-2xl font-bold text-white mb-6">
                        {language === "ru" ? "Читайте также" : "Оқыңыз"}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {relatedNews.map((item) => (
                            <Link key={item.id} href={`/news/${item.id}`} className="group bg-slate-900 border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:border-kz-blue transition-colors">
                                <div className="w-24 h-24 relative rounded-lg overflow-hidden shrink-0">
                                    <Image src="/news-placeholder.png" alt="" fill className="object-cover" />
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500 mb-1">{item.date}</div>
                                    <h4 className="font-bold text-white group-hover:text-kz-blue transition-colors line-clamp-2">
                                        {language === "ru" ? item.title_ru : item.title_kk}
                                    </h4>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </article>
        </div>
    );
}

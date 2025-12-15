"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import Link from "next/link";
import { ArrowRight, ChevronRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="bg-background min-h-screen pb-20">
      <Hero />

      {/* Bento Grid Section */}
      <section className="container mx-auto px-4 relative z-20 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Main News Card - Spans 2 cols */}
          <div className="md:col-span-2 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-kz-blue/50 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <span className="text-kz-blue text-xs font-bold uppercase tracking-wider">{t("home.mainNews")}</span>
              <ArrowUpRight className="text-slate-500 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-kz-blue transition-colors">
              {t("home.newsTitle")}
            </h3>
            <p className="text-slate-400 mb-4">
              {t("home.newsDesc")}
            </p>
            <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg w-full mb-4 overflow-hidden relative">
              <Image
                src="/hero-2.png"
                alt="Tournament"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <Link href="/news/1" className="text-white font-medium hover:underline">{t("home.readMore")} &rarr;</Link>
          </div>







        </div>
      </section>

      {/* Federation Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{t("home.aboutTitle")}</h2>
          <div className="w-24 h-1 bg-kz-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-slate-300 leading-relaxed text-lg">
            <p>
              {t("home.aboutDesc1")}
            </p>
            <p>
              {t("home.aboutDesc2")}
            </p>
            <div className="pt-4">
              <Link href="/about" className="text-kz-gold border-b border-kz-gold hover:text-white hover:border-white transition-colors pb-1">
                {t("home.historyLink")} &rarr;
              </Link>
            </div>
          </div>
          <div className="relative h-[400px] bg-slate-900 rounded-2xl overflow-hidden border border-white/10">
            {/* Placeholder for About Image */}
            <div className="absolute inset-0 flex items-center justify-center text-slate-700 font-bold">
              [Фото Федерации/Тренировки]
            </div>
          </div>
        </div>
      </section>



    </div>
  );
}

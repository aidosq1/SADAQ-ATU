"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Building, Mail, MapPin, Phone } from "lucide-react";

export default function RegionsPage() {
    const { t, language } = useLanguage();

    const regions = [
        { city: "Astana", title_ru: "Федерация г. Астана", title_kk: "Астана қалалық федерациясы", address: "пр. Туран 18", head: "Ахметов Д." },
        { city: "Almaty", title_ru: "Федерация г. Алматы", title_kk: "Алматы қалалық федерациясы", address: "ул. Абая 44", head: "Сарсенов Е." },
        { city: "Shymkent", title_ru: "Федерация г. Шымкент", title_kk: "Шымкент қалалық федерациясы", address: "ул. Тауке хана 5", head: "Омаров Б." },
        { city: "Karaganda", title_ru: "Карагандинская область", title_kk: "Қарағанды облысы", address: "пр. Бухар Жырау 12", head: "Ким А." },
        { city: "Atyrau", title_ru: "Атырауская область", title_kk: "Атырау облысы", address: "ул. Сатпаева 15", head: "Ермеков С." },
        { city: "Oskemen", title_ru: "ВКО", title_kk: "ШҚО", address: "ул. Кабанбай батыра 3", head: "Иванов В." },
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-12">
                {t("nav.federation.regions")}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regions.map((region, idx) => (
                    <div key={idx} className="bg-slate-900 border border-white/10 rounded-2xl p-6 hover:border-kz-blue/50 transition-colors group">
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-kz-blue group-hover:scale-110 transition-transform">
                                <Building className="w-6 h-6" />
                            </div>
                            <span className="bg-white/5 px-2 py-1 rounded text-xs font-bold text-slate-400 uppercase tracking-wider">
                                {region.city}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-4">
                            {language === "ru" ? region.title_ru : region.title_kk}
                        </h3>

                        <div className="space-y-3 text-sm text-slate-400">
                            <div className="flex items-center gap-3">
                                <MapPin className="w-4 h-4 text-kz-gold" />
                                <span>{region.address}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-kz-gold" />
                                <span>+7 (777) ... .. ..</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-kz-gold" />
                                <span>{region.city.toLowerCase()}@sadak-atu.kz</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

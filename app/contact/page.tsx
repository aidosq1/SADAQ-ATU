"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactPage() {
    const { t } = useLanguage();

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">
                    {t("contactPage.title")}
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-900 border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl">
                    {/* Info */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4">{t("contactPage.subtitle")}</h3>
                            <p className="text-slate-400 mb-6">
                                {t("contactPage.desc")}
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-kz-blue/10 rounded-full flex items-center justify-center text-kz-blue shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <strong className="block text-white">{t("contactPage.info.addressLabel")}</strong>
                                    <span className="text-slate-400">{t("contactPage.info.addressValue")}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-kz-blue/10 rounded-full flex items-center justify-center text-kz-blue shrink-0">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <strong className="block text-white">{t("contactPage.info.phoneLabel")}</strong>
                                    <span className="text-slate-400">+7 (777) 123-45-67</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-kz-blue/10 rounded-full flex items-center justify-center text-kz-blue shrink-0">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <strong className="block text-white">{t("contactPage.info.emailLabel")}</strong>
                                    <span className="text-slate-400">info@sadak-atu.kz</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">{t("contactPage.form.name")}</label>
                            <input type="text" className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:border-kz-blue outline-hidden transition-colors" placeholder={t("contactPage.form.namePlaceholder")} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">{t("contactPage.form.email")}</label>
                            <input type="email" className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:border-kz-blue outline-hidden transition-colors" placeholder={t("contactPage.form.emailPlaceholder")} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">{t("contactPage.form.message")}</label>
                            <textarea rows={4} className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:border-kz-blue outline-hidden transition-colors" placeholder={t("contactPage.form.messagePlaceholder")} />
                        </div>
                        <button type="submit" className="w-full bg-kz-blue text-white font-bold py-3 rounded-lg hover:bg-blue-600 transition-colors">
                            {t("contactPage.form.submit")}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

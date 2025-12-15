"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Send } from "lucide-react";

import { useState } from "react";
import { kazakhstanLocations } from "@/lib/locations";

export default function JoinPage() {
    const { t } = useLanguage();
    const [selectedRegion, setSelectedRegion] = useState("");

    // Form State
    const [formData, setFormData] = useState({
        fullName: "",
        iin: "",
        birthDate: "",
        region: "",
        city: "",
        ageCategory: "Adults (21+)",
        bowType: "recurve",
        category: "Sport"
    });

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (name === "region") {
            setSelectedRegion(value);
            setFormData(prev => ({ ...prev, region: value, city: "" }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus("idle");

        try {
            // Replace this with your Google Apps Script Web App URL
            const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz_XXXXXXXX/exec";

            // For now, we simulate a delay since we don't have the real URL yet
            await new Promise(resolve => setTimeout(resolve, 2000));
            console.log("Form Data Submitted:", formData);

            // Uncomment this when URL is ready
            // const response = await fetch(GOOGLE_SCRIPT_URL, {
            //     method: "POST",
            //     mode: "no-cors", // Important for Google Apps Script
            //     headers: { "Content-Type": "application/json" },
            //     body: JSON.stringify(formData)
            // });

            setStatus("success");
            setFormData({
                fullName: "",
                iin: "",
                birthDate: "",
                region: "",
                city: "",
                ageCategory: "Adults (21+)",
                bowType: "recurve",
                category: "Sport"
            });
            setSelectedRegion("");

        } catch (error) {
            console.error("Error submitting form:", error);
            setStatus("error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {t("joinPage.title")}
                    </h1>
                    <p className="text-slate-400 text-lg">
                        {t("joinPage.subtitle")}
                    </p>
                </div>

                {status === "success" ? (
                    <div className="bg-green-500/20 border border-green-500 rounded-2xl p-8 text-center">
                        <h3 className="text-2xl font-bold text-green-400 mb-2">Заявка успешно отправлена!</h3>
                        <p className="text-slate-300">Ваши данные сохранены. Мы свяжемся с вами в ближайшее время.</p>
                        <button
                            onClick={() => setStatus("idle")}
                            className="mt-6 bg-green-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-600 transition-colors"
                        >
                            Отправить еще одну заявку
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="bg-slate-900 border border-white/10 rounded-2xl p-8 shadow-2xl space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                                {t("joinPage.form.fullName")}
                            </label>
                            <input
                                name="fullName"
                                type="text"
                                required
                                value={formData.fullName}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                                {t("joinPage.form.iin")}
                            </label>
                            <input
                                name="iin"
                                type="text"
                                placeholder="000000000000"
                                maxLength={12}
                                required
                                value={formData.iin}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                                    {t("joinPage.form.birthDate")}
                                </label>
                                <input
                                    name="birthDate"
                                    type="date"
                                    required
                                    value={formData.birthDate}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                                    {t("joinPage.form.region")}
                                </label>
                                <select
                                    name="region"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                                    value={selectedRegion}
                                    onChange={handleChange}
                                >
                                    <option value="" className="bg-slate-900">Выберите регион</option>
                                    {Object.keys(kazakhstanLocations).map((region) => (
                                        <option key={region} value={region} className="bg-slate-900">{region}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {selectedRegion && (
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                                    {t("joinPage.form.city")}
                                </label>
                                <select
                                    name="city"
                                    required
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                                >
                                    <option value="" className="bg-slate-900">Выберите город</option>
                                    {(kazakhstanLocations as any)[selectedRegion]?.map((city: string) => (
                                        <option key={city} value={city} className="bg-slate-900">{city}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                                    {t("joinPage.form.ageCategory")}
                                </label>
                                <select
                                    name="ageCategory"
                                    value={formData.ageCategory}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                                >
                                    <option className="bg-slate-900">Adults (21+)</option>
                                    <option className="bg-slate-900">U21 (Juniors)</option>
                                    <option className="bg-slate-900">U18 (Cadets)</option>
                                    <option className="bg-slate-900">U15 (Boys/Girls)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                                    {t("joinPage.form.bowType")}
                                </label>
                                <select
                                    name="bowType"
                                    value={formData.bowType}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                                >
                                    <option className="bg-slate-900" value="recurve">{t("joinPage.form.bowTypes.recurve")}</option>
                                    <option className="bg-slate-900" value="compound">{t("joinPage.form.bowTypes.compound")}</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                                {t("joinPage.form.category")}
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                            >
                                <option className="bg-slate-900">Sport</option>
                                <option className="bg-slate-900">Coach</option>
                                <option className="bg-slate-900">Official</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-kz-gold text-black font-bold text-lg py-4 rounded-xl hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(253,185,19,0.3)] hover:shadow-[0_0_30px_rgba(253,185,19,0.5)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span>Отправка...</span>
                            ) : (
                                <>
                                    <Send className="w-5 h-5" />
                                    {t("joinPage.form.submit")}
                                </>
                            )}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

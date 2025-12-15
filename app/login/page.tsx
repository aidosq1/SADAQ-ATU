"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { LogIn } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const { t } = useLanguage();

    return (
        <div className="container mx-auto px-4 py-20 flex items-center justify-center min-h-[80vh]">
            <div className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">
                        {t("nav.login")}
                    </h1>
                    <p className="text-slate-400">
                        {t("hero.subtitle")}
                    </p>
                </div>

                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                            Email
                        </label>
                        <input
                            type="email"
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                            placeholder="mail@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wider">
                            Password
                        </label>
                        <input
                            type="password"
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-kz-gold outline-hidden transition-colors"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-kz-gold text-black font-bold text-lg py-4 rounded-xl hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(253,185,19,0.3)] hover:shadow-[0_0_30px_rgba(253,185,19,0.5)] flex items-center justify-center gap-2"
                    >
                        <LogIn className="w-5 h-5" />
                        {t("nav.login")}
                    </button>

                    <div className="text-center text-slate-500 text-sm">
                        <Link href="/join" className="hover:text-kz-gold transition-colors">
                            {t("nav.register")}
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

"use client";

import { Eye, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login implementation
        router.push("/admin");
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-kz-blue to-cyan-400 mx-auto flex items-center justify-center text-3xl mb-4">
                        🎯
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">Вход в систему</h1>
                    <p className="text-slate-400">Панель управления Sadaq Atu</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                                type="email"
                                className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-kz-blue outline-hidden transition-colors"
                                placeholder="admin@sadak-atu.kz"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Пароль</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                                type="password"
                                className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-kz-blue outline-hidden transition-colors"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-kz-blue text-white font-bold py-3 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-kz-blue/20"
                    >
                        Войти
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <Link href="/" className="text-sm text-slate-500 hover:text-white transition-colors">
                        Вернуться на сайт
                    </Link>
                </div>
            </div>
        </div>
    );
}

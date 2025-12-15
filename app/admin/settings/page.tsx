"use client";

import { Save, Shield, User } from "lucide-react";

export default function AdminSettingsPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Настройки системы</h1>

            <div className="max-w-2xl bg-slate-950 border border-white/10 rounded-xl p-8">
                <form className="space-y-6">
                    <div>
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <User className="w-5 h-5 text-kz-blue" />
                            Профиль администратора
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Имя</label>
                                <input type="text" defaultValue="Admin" className="w-full bg-slate-900 border border-white/10 rounded p-3 text-white" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Email</label>
                                <input type="email" defaultValue="admin@sadak-atu.kz" className="w-full bg-slate-900 border border-white/10 rounded p-3 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-white/10">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-kz-blue" />
                            Безопасность
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Сменить пароль</label>
                                <input type="password" placeholder="Новый пароль" className="w-full bg-slate-900 border border-white/10 rounded p-3 text-white" />
                            </div>
                            <div>
                                <input type="password" placeholder="Подтвердите пароль" className="w-full bg-slate-900 border border-white/10 rounded p-3 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button type="button" className="bg-kz-blue text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-600 transition-colors">
                            <Save className="w-5 h-5" />
                            Сохранить изменения
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

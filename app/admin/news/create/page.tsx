"use client";

import { Save, X } from "lucide-react";
import Link from "next/link";

export default function CreateNewsPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Создать новость</h1>
                <div className="flex gap-4">
                    <Link
                        href="/admin/news"
                        className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-slate-400 hover:text-white"
                    >
                        Отмена
                    </Link>
                    <button className="bg-kz-blue text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-600 transition-colors">
                        <Save className="w-5 h-5" />
                        Сохранить
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Russian Content */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest border-b border-white/10 pb-2">
                        На русском
                    </h2>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Заголовок (RU)</label>
                        <input type="text" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 focus:border-kz-blue outline-hidden" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Краткое описание (RU)</label>
                        <textarea className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 h-24 focus:border-kz-blue outline-hidden" />
                    </div>
                </div>

                {/* Kazakh Content */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-kz-gold uppercase tracking-widest border-b border-white/10 pb-2">
                        Қазақша
                    </h2>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Тақырып (KK)</label>
                        <input type="text" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 focus:border-kz-gold outline-hidden" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Қысқаша сипаттама (KK)</label>
                        <textarea className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 h-24 focus:border-kz-gold outline-hidden" />
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
                <label className="block text-sm font-medium text-slate-300 mb-2">Изображение обложки</label>
                <div className="border-2 border-dashed border-white/10 rounded-xl p-12 text-center hover:border-kz-blue/50 transition-colors cursor-pointer bg-slate-950">
                    <div className="text-slate-400">Нажмите чтобы загрузить изображение</div>
                    <div className="text-xs text-slate-600 mt-2">PNG, JPG до 5MB</div>
                </div>
            </div>
        </div>
    );
}

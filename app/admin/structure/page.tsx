"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Plus, Trash2, Edit, Users, Camera, Briefcase } from "lucide-react";
import { useState } from "react";

export default function AdminStructurePage() {
    const [activeTab, setActiveTab] = useState<"leadership" | "coaches">("leadership");

    const leaders = [
        { id: 1, name: "Ахметов Диас", role: "Президент Федерации", image: "avatar1.jpg" },
        { id: 2, name: "Иванов Иван", role: "Вице-президент", image: "avatar2.jpg" },
    ];

    const coaches = [
        { id: 1, name: "B. Izbasarov", role: "Главный тренер", image: "coach1.jpg" },
        { id: 2, name: "V. Shin", role: "Старший тренер", image: "coach2.jpg" },
    ];

    const currentList = activeTab === "leadership" ? leaders : coaches;

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Структура Федерации</h1>
                <button className="bg-kz-blue text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-600 transition-colors">
                    <Plus className="w-5 h-5" />
                    Добавить сотрудника
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8 border-b border-white/10 pb-4">
                <button
                    onClick={() => setActiveTab("leadership")}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === "leadership" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}
                >
                    Руководство
                </button>
                <button
                    onClick={() => setActiveTab("coaches")}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === "coaches" ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}
                >
                    Тренерский штаб
                </button>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentList.map((item) => (
                    <div key={item.id} className="bg-slate-950 border border-white/10 rounded-xl p-6 group hover:border-kz-gold/30 transition-colors">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center overflow-hidden">
                                {item.image.includes("avatar") || item.image.includes("coach") ? (
                                    <div className="w-full h-full bg-slate-800 flex items-center justify-center text-xs text-slate-500">
                                        <Camera className="w-6 h-6" />
                                    </div>
                                ) : (
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                )}
                            </div>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 hover:bg-white/10 rounded text-blue-400"><Edit className="w-4 h-4" /></button>
                                <button className="p-2 hover:bg-white/10 rounded text-red-400"><Trash2 className="w-4 h-4" /></button>
                            </div>
                        </div>

                        <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                            <Briefcase className="w-4 h-4 text-kz-gold" />
                            {item.role}
                        </div>
                    </div>
                ))}

                {/* Add New Placeholder Card */}
                <button className="bg-slate-950/50 border border-white/10 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-slate-500 hover:text-white hover:border-white/30 transition-colors h-full min-h-[180px]">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
                        <Plus className="w-6 h-6" />
                    </div>
                    <span className="font-medium">Добавить {activeTab === "leadership" ? "руководителя" : "тренера"}</span>
                </button>
            </div>
        </div>
    );
}

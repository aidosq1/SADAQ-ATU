"use client";

import { Edit, Plus, Trash2, File, Download } from "lucide-react";

export default function AdminDocumentsPage() {
    const docs = [
        { id: 1, name: "Устав Федерации.pdf", size: "2.4 MB", date: "12.01.2024", type: "PDF" },
        { id: 2, name: "Правила соревнований 2025.docx", size: "540 KB", date: "10.03.2025", type: "DOCX" },
        { id: 3, name: "Антидопинговая политика.pdf", size: "1.1 MB", date: "15.02.2024", type: "PDF" },
    ];

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Документы</h1>
                <button className="bg-kz-blue text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-600 transition-colors">
                    <Plus className="w-5 h-5" />
                    Загрузить файл
                </button>
            </div>

            <div className="bg-slate-950 border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 text-slate-400 uppercase font-bold tracking-wider">
                        <tr>
                            <th className="p-4">Название файла</th>
                            <th className="p-4">Размер</th>
                            <th className="p-4">Дата загрузки</th>
                            <th className="p-4 text-right">Действия</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {docs.map((item) => (
                            <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-4 font-semibold text-white flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-red-500/20 flex items-center justify-center text-red-400">
                                        <File className="w-4 h-4" />
                                    </div>
                                    {item.name}
                                </td>
                                <td className="p-4 text-slate-400">{item.size}</td>
                                <td className="p-4 text-slate-400">{item.date}</td>
                                <td className="p-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-white/10 rounded text-green-400" title="Скачать">
                                            <Download className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded text-slate-400" title="Переименовать">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded text-red-400" title="Удалить">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

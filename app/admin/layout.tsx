"use client";

import { BarChart3, FileText, Home, Layers, LayoutDashboard, LogOut, Settings, Users, Briefcase } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    // If on login page, don't show the admin shell
    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    const menu = [
        { name: "Дашборд", href: "/admin", icon: <LayoutDashboard /> },
        { name: "Новости", href: "/admin/news", icon: <FileText /> },
        { name: "Спортсмены", href: "/admin/athletes", icon: <Users /> },
        { name: "Структура", href: "/admin/structure", icon: <Briefcase /> },
        { name: "Документы", href: "/admin/documents", icon: <Layers /> },
        { name: "Рейтинги", href: "/admin/rankings", icon: <BarChart3 /> },
        { name: "Настройки", href: "/admin/settings", icon: <Settings /> },
    ];

    return (
        <div className="flex h-screen bg-slate-950 text-white">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-white/10">
                    <span className="font-bold text-xl tracking-tight">
                        SADAK<span className="text-kz-gold">ADMIN</span>
                    </span>
                </div>

                <nav className="flex-grow p-4 space-y-2">
                    {menu.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${pathname === item.href
                                ? "bg-kz-blue text-white"
                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            <div className="w-5 h-5">{item.icon}</div>
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors">
                        <LogOut className="w-5 h-5" />
                        <span>Выйти на сайт</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow overflow-auto bg-slate-900">
                <header className="h-16 bg-slate-950 border-b border-white/10 flex items-center justify-between px-8 sticky top-0 z-10">
                    <h2 className="font-bold text-lg">Панель администратора</h2>
                    <div className="w-8 h-8 rounded-full bg-kz-gold/20 flex items-center justify-center text-kz-gold font-bold">
                        A
                    </div>
                </header>
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}

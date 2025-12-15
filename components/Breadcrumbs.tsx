"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function Breadcrumbs() {
    const pathname = usePathname();
    const { t, language } = useLanguage();

    if (pathname === "/") return null;

    const paths = pathname.split("/").filter(Boolean);

    // Helper to get readable names for paths
    const getPathName = (path: string) => {
        const key = `nav.${path}`; // simplified lookup logic
        // This is a basic implementation. Ideally, we map paths to dictionary keys more robustly.
        // For now, let's map known routes manually for perfect display
        const map: Record<string, string> = {
            "about": t("nav.federation.about"),
            "regions": t("nav.federation.regions"),
            "documents": t("nav.federation.documents"),
            "rankings": t("nav.sport.rankings"),
            "calendar": t("nav.sport.calendar"),
            "news": t("nav.media.news"),
            "team": t("nav.team.title"),
            "contact": t("nav.contact"),
        };
        return map[path] || path;
    };

    return (
        <div className="container mx-auto px-4 py-4 pt-24 mb-[-2rem]">
            <div className="flex items-center gap-2 text-sm text-slate-400">
                <Link href="/" className="hover:text-kz-gold transition-colors flex items-center gap-1">
                    <Home className="w-4 h-4" />
                    {t("nav.home") || (language === "ru" ? "Главная" : "Басты бет")}
                </Link>
                {paths.map((path, index) => {
                    const href = `/${paths.slice(0, index + 1).join("/")}`;
                    const isLast = index === paths.length - 1;

                    return (
                        <div key={path} className="flex items-center gap-2">
                            <ChevronRight className="w-4 h-4 text-slate-600" />
                            {isLast ? (
                                <span className="text-white font-medium capitalize">
                                    {getPathName(path)}
                                </span>
                            ) : (
                                <Link href={href} className="hover:text-kz-gold transition-colors capitalize">
                                    {getPathName(path)}
                                </Link>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

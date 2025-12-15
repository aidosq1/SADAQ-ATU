"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useLanguage } from "./LanguageProvider";
import Image from "next/image";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "ru" ? "kk" : "ru");
  };

  const navItems = [
    {
      key: "federation",
      label: t("nav.federation.title"),
      items: [
        { label: t("nav.federation.about"), href: "/about" },
        { label: t("nav.federation.leadership"), href: "/leadership" },
        { label: t("nav.federation.regions"), href: "/regions" },
        { label: t("nav.federation.documents"), href: "/documents" },
        { label: t("nav.federation.history"), href: "/history" },
      ]
    },
    {
      key: "sport",
      label: t("nav.sport.title"),
      items: [
        { label: t("nav.sport.rankings"), href: "/rankings" },
        { label: t("nav.sport.calendar"), href: "/calendar" },

        { label: t("nav.sport.rules"), href: "/rules" },
        { label: t("nav.sport.antidoping"), href: "/antidoping" },
      ]
    },
    {
      key: "team",
      label: t("nav.team.title"),
      items: [
        { label: t("nav.team.main"), href: "/team?cat=main" },
        { label: t("nav.team.u23"), href: "/team?cat=u23" },
        { label: t("nav.team.coaches"), href: "/team?cat=coaches" },
      ]
    },

    {
      key: "media",
      label: t("nav.media.title"),
      items: [
        { label: t("nav.media.news"), href: "/news" },
        { label: t("nav.media.gallery"), href: "/gallery" },
      ]
    },
    {
      key: "contact",
      label: t("nav.contact"),
      href: "/contact"
    }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="w-full max-w-[1920px] mx-auto px-2 lg:px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group relative z-50 -ml-20">
          <div className="relative w-[340px] h-24 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo_full.png"
              alt="Sadaq Atu Main Logo"
              fill
              className="object-contain drop-shadow-[0_0_15px_rgba(253,185,19,0.2)]"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = item.items
              ? item.items.some(sub => pathname === sub.href)
              : pathname === item.href;

            return (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.key)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.items ? (
                  <button className={cn(
                    "flex items-center gap-1 text-sm font-bold uppercase tracking-wider transition-colors py-8 relative",
                    (activeDropdown === item.key || isActive) ? "text-kz-gold" : "text-white/80 hover:text-white"
                  )}>
                    {item.label}
                    <ChevronDown className={cn("w-4 h-4 transition-transform", activeDropdown === item.key ? "rotate-180" : "")} />
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-6 left-0 right-0 h-0.5 bg-kz-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                ) : (
                  <Link
                    href={item.href!}
                    className={cn(
                      "text-sm font-bold uppercase tracking-wider transition-colors py-8 block relative",
                      isActive ? "text-kz-gold" : "text-white/80 hover:text-white"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-6 left-0 right-0 h-0.5 bg-kz-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                )}

                {/* Dropdown */}
                <AnimatePresence>
                  {activeDropdown === item.key && item.items && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-slate-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl p-2"
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-kz-blue/5 to-transparent pointer-events-none" />
                      {item.items.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className={cn(
                            "block px-4 py-3 text-sm rounded-lg transition-colors",
                            pathname === subItem.href
                              ? "bg-kz-blue text-white font-medium"
                              : "text-slate-300 hover:text-white hover:bg-white/10"
                          )}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="hidden xl:flex items-center gap-6">


          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-white hover:text-kz-gold transition-colors font-medium border border-white/10 px-3 py-1.5 rounded-full"
          >
            <Globe className="w-4 h-4" />
            <span className="uppercase">{language}</span>
          </button>
          <Link
            href="/join"
            className="bg-kz-gold text-black px-6 py-2.5 rounded-full font-bold text-sm hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(253,185,19,0.3)] hover:shadow-[0_0_30px_rgba(253,185,19,0.5)] transform hover:-translate-y-0.5"
          >
            {t("nav.register")}
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="xl:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden fixed inset-0 top-0 bg-slate-900 z-40 overflow-y-auto pt-32 pb-10"
          >
            {/* Mobile Close Button */}
            <button
              className="absolute top-8 right-8 text-white p-2"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>

            <div className="p-6 space-y-2">
              {navItems.map((item) => (
                <div key={item.key} className="border-b border-white/10 pb-4 last:border-0">
                  {item.items ? (
                    <div className="space-y-4">
                      <div className="text-kz-gold font-bold uppercase tracking-wider text-sm mb-2 opacity-70">
                        {item.label}
                      </div>
                      <div className="flex flex-col gap-3 pl-4 border-l border-white/10">
                        {item.items.map(subItem => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="text-white font-medium text-lg"
                            onClick={() => setIsOpen(false)}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href!}
                      className="text-white font-bold text-xl block py-2"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}

              <div className="pt-8 flex flex-col gap-6">


                <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl">
                  <span className="text-slate-400">Language</span>
                  <button
                    onClick={toggleLanguage}
                    className="text-white font-bold uppercase bg-white/10 px-4 py-2 rounded-lg"
                  >
                    {language === "ru" ? "Русский" : "Қазақша"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header >
  );
}

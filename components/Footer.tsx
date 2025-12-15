"use client";

import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-slate-900 border-t border-white/10 pt-16 pb-8 relative">
            <div className="absolute top-0 left-0 right-0 h-3 bg-repeat-x opacity-20" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='20' viewBox='0 0 40 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0c5 0 8 4 10 5s5-3 10-3v2c-5 0-8 4-10 6s-5-2-10-2-7 4-10 2-8-6-10-6V2c5 0 8 3 10 3s5-5 10-5z' fill='%23FDB913' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
            }} />
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Image
                                src="/logo_full.png"
                                alt="Federation Logo"
                                width={300}
                                height={300}
                                className="object-contain"
                            />
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            {t("footer.desc")}
                        </p>

                        <div className="pt-6 flex flex-row items-end gap-6 overflow-x-auto">
                            <div>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">
                                    {t("footer.generalPartner")}
                                </p>
                                <div className="relative w-40 h-14 grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100">
                                    <Image
                                        src="/samruk.png"
                                        alt="Samruk Kazyna"
                                        fill
                                        className="object-contain object-left"
                                    />
                                </div>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">
                                    {t("footer.partners")}
                                </p>
                                <div className="relative w-40 h-14 grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100">
                                    <Image
                                        src="/sport_qory.png"
                                        alt="Sport Qory"
                                        fill
                                        className="object-contain object-left"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>



                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">{t("footer.contactTitle")}</h3>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-kz-gold shrink-0" />
                                <span>г. Астана, пр. Туран 18, Бизнес-центр "Туран"</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-kz-gold shrink-0" />
                                <span>+7 (777) 123-45-67</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-kz-gold shrink-0" />
                                <span>info@sadak-atu.kz</span>
                            </li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">{t("footer.socialTitle")}</h3>
                        <div className="flex gap-4">
                            <Link href="https://www.instagram.com/kazarchery_official/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-kz-blue transition-colors">
                                <Instagram className="w-5 h-5" />
                            </Link>
                            <Link href="https://www.youtube.com/@QR%C5%ABlttyqsadaqatufederasiyasy" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-red-600 transition-colors">
                                <Youtube className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} {t("footer.rights")}</p>
                </div>
            </div>
        </footer>
    );
}

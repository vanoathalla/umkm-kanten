"use client";

import Link from "next/link";
import { Store, MapPin, Building2, PhoneCall, ArrowUpRight, Sparkles } from "lucide-react";

const quickMenus = [
  {
    href: "/umkm",
    title: "Daftar UMKM",
    subtitle: "Katalog Produk & Jasa",
    badge: "21+ Usaha",
    description: "Temukan ragam kuliner, kerajinan, & usaha lokal Kanten",
    icon: Store,
    gradient: "from-amber-500/20 via-[#ffaa4d]/10 to-transparent",
    borderHover: "hover:border-[#ffaa4d]",
    iconBg: "bg-[#ffaa4d]/15 text-[#ffaa4d]",
    badgeBg: "bg-[#ffaa4d]/15 text-[#ffaa4d] dark:text-[#ffaa4d]",
  },
  {
    href: "/peta-potensi",
    title: "Peta Potensi",
    subtitle: "Sebaran Lokasi Desa",
    badge: "Peta Digital",
    description: "Eksplorasi peta interaktif lokasi UMKM & potensi wilayah",
    icon: MapPin,
    gradient: "from-blue-500/20 via-[#011f6d]/10 to-transparent",
    borderHover: "hover:border-blue-500",
    iconBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    badgeBg: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  },
  {
    href: "/tentang",
    title: "Tentang Desa",
    subtitle: "Profil & Budaya Kanten",
    badge: "Info Desa",
    description: "Mengenal sejarah, keunggulan, dan visi kemakmuran desa",
    icon: Building2,
    gradient: "from-emerald-500/20 via-emerald-500/10 to-transparent",
    borderHover: "hover:border-emerald-500",
    iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    badgeBg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  },
  {
    href: "/kontak",
    title: "Hubungi Admin",
    subtitle: "Informasi & Bantuan",
    badge: "Respon Cepat",
    description: "Layanan informasi, pendaftaran UMKM & kontak WhatsApp",
    icon: PhoneCall,
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500",
    iconBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
    badgeBg: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  },
];

export default function QuickMenuSection() {
  return (
    <section className="relative z-20 -mt-12 sm:-mt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header for Mobile clarity */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 sm:p-8 shadow-xl border border-gray-100 dark:border-gray-800 backdrop-blur-lg">
        <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100 dark:border-gray-800">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#011f6d]/5 dark:bg-white/10 text-[#011f6d] dark:text-[#ffaa4d] text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles size={12} className="text-[#ffaa4d]" />
              <span>Akses Cepat Menu</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: "var(--font-poppins)" }}>
              Menu Utama Portal Desa
            </h2>
          </div>
          <p className="hidden md:block text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-xs text-right">
            Pilih menu di bawah ini untuk mengakses langsung layanan & informasi Desa Kanten
          </p>
        </div>

        {/* Kotak-kotak Grid (2 columns on mobile, 4 columns on desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {quickMenus.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-800 border border-gray-200/80 dark:border-gray-700/80 ${item.borderHover} shadow-xs hover:shadow-md transition-all duration-300 active:scale-[0.98]`}
              >
                {/* Subtle gradient background on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Top Row: Icon & Badge */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${item.iconBg} flex items-center justify-center font-semibold transition-transform duration-300 group-hover:scale-110 shrink-0`}>
                      <Icon size={20} className="sm:w-[22px] sm:h-[22px]" />
                    </div>
                    <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold ${item.badgeBg} shrink-0`}>
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-bold text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-[#011f6d] dark:group-hover:text-[#ffaa4d] transition-colors leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 font-medium mb-2">
                    {item.subtitle}
                  </p>
                  <p className="hidden xs:block text-[11px] text-gray-400 dark:text-gray-500 leading-snug line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* Bottom action indicator */}
                <div className="mt-3 pt-2 border-t border-gray-100 dark:border-gray-700/50 flex items-center justify-between text-xs font-semibold text-gray-600 dark:text-gray-300 group-hover:text-[#011f6d] dark:group-hover:text-[#ffaa4d]">
                  <span className="text-[11px] sm:text-xs">Buka Menu</span>
                  <div className="w-6 h-6 rounded-full bg-white dark:bg-gray-700 group-hover:bg-[#011f6d] dark:group-hover:bg-[#ffaa4d] text-gray-400 group-hover:text-white dark:group-hover:text-[#011f6d] flex items-center justify-center transition-all duration-300 shadow-xs">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

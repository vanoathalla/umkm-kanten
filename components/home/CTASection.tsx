import Link from "next/link";
import { MapPin } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 bg-[#011f6d] relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#ffaa4d]/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#ffaa4d]/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <p className="aksara text-[#ffaa4d]/60 text-2xl tracking-widest mb-3" aria-hidden="true">ꦢꦺꦱꦏꦤ꧀ꦠꦺꦤ꧀</p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-poppins)" }}>
          Temukan Potensi & Usaha Desa Kanten
        </h2>
        <p className="text-white/75 text-base mb-8 leading-relaxed max-w-lg mx-auto">
          Dukung pertumbuhan ekonomi lokal dan perkembangan UMKM di Desa Kanten, Imogiri.
        </p>

        <div className="flex justify-center">
          <Link
            href="/kontak"
            className="inline-flex items-center justify-center gap-2 bg-[#ffaa4d] text-[#011f6d] font-bold px-8 py-3.5 rounded-xl hover:bg-[#ff9826] transition-all duration-200 hover:-translate-y-1 hover:shadow-xl text-sm"
          >
            <MapPin size={18} aria-hidden="true" />
            Informasi & Lokasi Desa
          </Link>
        </div>
      </div>
    </section>
  );
}

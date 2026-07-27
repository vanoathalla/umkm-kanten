import { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageSquare, ArrowLeft, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Kontak & Layanan | Direktori UMKM Desa Kanten",
  description: "Hubungi tim pengelola atau admin Desa Kanten untuk informasi UMKM, pendaftaran usaha, dan bantuan lokasi.",
};

export default function KontakPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#011f6d] dark:text-gray-400 dark:hover:text-[#ffaa4d] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">Hubungi Kami</span>
          <h1
            className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1 mb-3"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            Kontak & Informasi Desa Kanten
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Punya pertanyaan mengenai produk UMKM, lokasi usaha, atau pendaftaran usaha baru? Kami siap membantu Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: WhatsApp */}
          <a
            href="https://wa.me/628123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-emerald-500 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MessageSquare size={24} />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">WhatsApp Admin</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
                Layanan pesan cepat untuk informasi UMKM & konsultasi usaha.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:underline">
              Chat Sekarang &rarr;
            </span>
          </a>

          {/* Card 2: Lokasi */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#011f6d]/10 dark:bg-[#ffaa4d]/10 text-[#011f6d] dark:text-[#ffaa4d] flex items-center justify-center mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">Alamat Balai Desa</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Desa Kanten, Kecamatan Imogiri, Kabupaten Bantul, D.I. Yogyakarta 55782
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 text-[11px] text-gray-400">
              Kec. Imogiri, Kab. Bantul
            </div>
          </div>

          {/* Card 3: Jam Layanan */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                <Clock size={24} />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">Jam Operasional</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-2">
                Senin - Jumat: 08:00 - 15:00 WIB
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Sabtu - Minggu: Layanan Online WhatsApp
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 text-[11px] text-gray-400">
              Respon pesan maks. 24 jam
            </div>
          </div>

        </div>

        {/* Interactive Map Embed */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4" style={{ fontFamily: "var(--font-poppins)" }}>
            Lokasi Desa Kanten di Google Maps
          </h2>
          <div className="rounded-2xl overflow-hidden h-72 sm:h-96 bg-gray-100 dark:bg-gray-800">
            <iframe
              title="Lokasi Desa Kanten"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.2!2d110.3973!3d-7.9553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5b2f14a1b1b1%3A0x0!2sDesa%20Kanten%2C%20Imogiri%2C%20Bantul!5e0!3m2!1sid!2sid!4v1234567890"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

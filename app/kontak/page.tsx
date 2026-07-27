import { Metadata } from "next";
import Link from "next/link";
import { MapPin, Building2, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Kontak & Lokasi | Direktori UMKM Desa Kanten",
  description: "Informasi alamat balai desa dan lokasi peta Desa Kanten, Kecamatan Imogiri, Kabupaten Bantul.",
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
          <span className="section-label">Informasi Wilayah</span>
          <h1
            className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1 mb-3"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            Kontak & Lokasi Desa Kanten
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Informasi alamat balai desa dan lokasi geografis Desa Kanten, Kecamatan Imogiri, Kabupaten Bantul.
          </p>
        </div>

        {/* Info Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          
          {/* Card 1: Lokasi Balai Desa */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#011f6d]/10 dark:bg-[#ffaa4d]/10 text-[#011f6d] dark:text-[#ffaa4d] flex items-center justify-center mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">Alamat Balai Desa</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Desa Kanten, Kalurahan Imogiri, Kecamatan Imogiri, Kabupaten Bantul, D.I. Yogyakarta 55782
              </p>
            </div>
            <div className="pt-3 border-t border-gray-100 dark:border-gray-800 text-xs font-medium text-[#011f6d] dark:text-[#ffaa4d]">
              Kecamatan Imogiri, Kabupaten Bantul
            </div>
          </div>

          {/* Card 2: Layanan Direktori */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                <Building2 size={24} />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">Portal Direktori UMKM</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Website ini difungsikan sebagai katalog promosi digital potensi produk dan jasa UMKM lokal warga Desa Kanten.
              </p>
            </div>
            <div className="pt-3 border-t border-gray-100 dark:border-gray-800 text-xs font-medium text-amber-600 dark:text-amber-400">
              Pengembangan Komunitas Desa Kanten
            </div>
          </div>

        </div>

        {/* Interactive Map Embed */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4" style={{ fontFamily: "var(--font-poppins)" }}>
            Peta Lokasi Desa Kanten di Google Maps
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

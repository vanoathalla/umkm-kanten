import { notFound } from "next/navigation";
import UMKMDetailClient from "./UMKMDetailClient";
import type { Metadata } from "next";
import { umkmData } from "@/data/umkm";

export function generateStaticParams() {
  return umkmData.map((u) => ({ id: u.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const umkm = umkmData.find((u) => u.id === id);
  if (!umkm) return { title: "UMKM tidak ditemukan" };
  return {
    title:       `${umkm.nama} | UMKM Desa Kanten`,
    description: umkm.deskripsi,
    openGraph: {
      title:       umkm.nama,
      description: umkm.deskripsi,
      images:      umkm.cover ? [umkm.cover] : [],
    },
  };
}

export default async function UMKMDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const umkm = umkmData.find((u) => u.id === id);
  if (!umkm) notFound();

  // Related UMKM: same kategori, exclude current
  let related = umkmData
    .filter((u) => u.kategori === umkm.kategori && u.id !== id)
    .slice(0, 4);

  // Fallback: if less than 3 related, fill with other UMKM
  if (related.length < 3) {
    related = umkmData.filter((u) => u.id !== id).slice(0, 4);
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://umkmkanten.com";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": umkm.nama,
    "description": umkm.deskripsi,
    "image": umkm.cover ? [umkm.cover] : (umkm.logo ? [umkm.logo] : []),
    "address": {
      "@type": "PostalAddress",
      "streetAddress": umkm.alamat || `RT ${umkm.rt}, Kanten`,
      "addressLocality": "Imogiri",
      "addressRegion": "Bantul, Yogyakarta",
      "addressCountry": "ID",
    },
    "telephone": umkm.whatsapp ? `+62${umkm.whatsapp.replace(/^62|^0/, "")}` : undefined,
    "url": `${baseUrl}/umkm/${umkm.id}`,
    "hasMap": umkm.maps || undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <UMKMDetailClient umkm={umkm} related={related} />
    </>
  );
}

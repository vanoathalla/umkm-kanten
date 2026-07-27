"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, type UMKMRow } from "@/lib/supabase";
import { Plus, Pencil, Trash2, Store, Star, MapPin, Tag, AlertCircle } from "lucide-react";
import AdminHeader from "@/components/AdminHeader";

export default function AdminDashboard() {
  const [umkmList, setUmkmList] = useState<UMKMRow[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError("");
    const { data, error } = await supabase
      .from("umkm")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setUmkmList(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id: string, nama: string) => {
    if (!confirm(`Hapus "${nama}"? Aksi ini tidak bisa dibatalkan.`)) return;
    setDeleting(id);
    await supabase.from("umkm").delete().eq("id", id);
    setDeleting(null);
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader
        title="Dashboard"
        subtitle="Kelola data UMKM Desa Kanten"
        onRefresh={fetchData}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: "Total UMKM",  value: umkmList.length,                                        icon: Store,  color: "text-blue-600 bg-blue-50" },
            { label: "Featured",    value: umkmList.filter(u => u.featured).length,                icon: Star,   color: "text-amber-500 bg-amber-50" },
            { label: "RT Terisi",   value: new Set(umkmList.map(u => u.rt)).size,                  icon: MapPin, color: "text-emerald-600 bg-emerald-50" },
            { label: "Kategori",    value: new Set(umkmList.map(u => u.kategori)).size,            icon: Tag,    color: "text-purple-600 bg-purple-50" },
          ].map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-2`}>
                  <Icon size={20} />
                </div>
                <p className="text-2xl font-bold text-[#011f6d]">{s.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            );
          })}
        </div>

        {/* Header list */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900 text-base">Daftar UMKM</h2>
          <Link
            href="/admin/umkm/baru"
            className="flex items-center gap-1.5 bg-[#011f6d] hover:bg-[#1a3d96] text-white text-xs font-semibold px-4 py-2 rounded-xl transition shadow-sm"
          >
            <Plus size={14} /> Tambah UMKM
          </Link>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm">
            <AlertCircle size={15} /> {error}
          </div>
        )}

        {/* Table */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="py-16 text-center">
              <div className="w-8 h-8 border-2 border-[#011f6d] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-gray-400 text-sm">Memuat data...</p>
            </div>
          ) : umkmList.length === 0 ? (
            <div className="py-16 text-center">
              <Store size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">Belum ada UMKM. Tambahkan yang pertama!</p>
              <Link href="/admin/umkm/baru" className="inline-flex items-center gap-1.5 mt-4 bg-[#011f6d] text-white text-xs font-semibold px-4 py-2 rounded-xl">
                <Plus size={13} /> Tambah UMKM
              </Link>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-400 uppercase tracking-wide bg-gray-50/60">
                  <th className="text-left px-5 py-3 font-medium">Nama</th>
                  <th className="text-left px-3 py-3 font-medium hidden sm:table-cell">RT</th>
                  <th className="text-left px-3 py-3 font-medium hidden sm:table-cell">Kategori</th>
                  <th className="text-right px-5 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {umkmList.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-gray-50 last:border-0 hover:bg-blue-50/30 transition"
                  >
                    <td className="px-5 py-3">
                      <p className="font-semibold text-gray-900 text-sm truncate max-w-[200px]">{u.nama}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{u.whatsapp || "—"}</p>
                    </td>
                    <td className="px-3 py-3 hidden sm:table-cell">
                      <span className="text-xs bg-[#011f6d]/8 text-[#011f6d] px-2 py-1 rounded-full font-medium">
                        {u.rt}
                      </span>
                    </td>
                    <td className="px-3 py-3 hidden sm:table-cell text-xs text-gray-500">{u.kategori}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/umkm/${u.id}`}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#011f6d]/8 hover:bg-[#011f6d] text-[#011f6d] hover:text-white transition"
                          title="Edit"
                        >
                          <Pencil size={13} />
                        </Link>
                        <button
                          onClick={() => handleDelete(u.id, u.nama)}
                          disabled={deleting === u.id}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-50 hover:bg-red-500 text-red-500 hover:text-white transition disabled:opacity-50"
                          title="Hapus"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

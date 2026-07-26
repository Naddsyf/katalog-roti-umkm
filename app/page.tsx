"use client";

import { useState } from "react";
import dataProduk from "@/data/roti.json";
import RotiCard from "@/components/RotiCard";
import { Search, X, MessageCircle, MapPin, Sparkles } from "lucide-react";

export default function Home() {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const NOMOR_WA_UMKM = "628123456789";

  const kategoriList = ["Semua", ...Array.from(new Set(dataProduk.map((item) => item.kategori)))];

  const produkFiltered = dataProduk.filter((item) => {
    const query = searchQuery.toLowerCase().trim();
    const matchKategori = kategoriAktif === "Semua" || item.kategori === kategoriAktif;
    
    const matchSearch =
      item.nama.toLowerCase().includes(query) ||
      item.kategori.toLowerCase().includes(query);

    return matchKategori && matchSearch;
  });

  const urlWATanyaUmum = `https://wa.me/${NOMOR_WA_UMKM}?text=${encodeURIComponent(
    "Halo, saya ingin bertanya mengenai stok produk..."
  )}`;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C2825] font-sans antialiased selection:bg-amber-200">
      
      {/* HEADER UTAMA: MEMAKAI WARNA #815854 */}
      <header className="bg-gradient-to-b from-[#815854] to-[#6A4643] text-[#FAF7F2] border-b border-[#6A4643]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-12 pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              {/* BADGE DI HEADER */}
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-amber-200 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full mb-3 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Freshly Baked Daily</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-serif text-white leading-tight">
                Toko Mas Haris
              </h1>
              
              <p className="text-stone-200 text-sm sm:text-base mt-2.5 leading-relaxed font-normal max-w-xl">
                Nikmati pilihan Roti Tawar lembut dan 12 varian selai lezat. Silakan pilih produk favorit dan pesan mudah via WhatsApp.
              </p>
            </div>

            {/* INPUT PENCARIAN DI DALAM HEADER #815854 */}
            <div className="w-full md:w-80 relative">
              <input
                type="text"
                placeholder="Cari roti, rasa selai..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/15 text-xs text-white placeholder:text-stone-300 border border-white/25 rounded-2xl pl-10 pr-9 py-3 focus:outline-none focus:bg-white focus:text-stone-900 focus:placeholder:text-stone-400 focus:border-white transition shadow-inner backdrop-blur-md"
              />
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-300" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-3 text-stone-300 hover:text-white transition"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* STICKY FILTER KATEGORI NAVBAR */}
      <nav className="sticky top-0 z-30 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-3 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {kategoriList.map((kat) => (
            <button
              key={kat}
              onClick={() => setKategoriAktif(kat)}
              className={`px-5 py-2 rounded-xl text-xs font-bold tracking-wide transition-all duration-200 whitespace-nowrap active:scale-95 ${
                kategoriAktif === kat
                  ? "bg-[#815854] text-white shadow-sm"
                  : "bg-white text-stone-700 border border-stone-200/80 hover:bg-stone-100 hover:text-stone-900"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </nav>

      {/* KATALOG GRID PRODUK */}
      <main className="max-w-6xl mx-auto px-6 sm:px-10 py-10">
        {produkFiltered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {produkFiltered.map((item) => (
              <RotiCard key={item.id} produk={item} nomorWA={NOMOR_WA_UMKM} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-stone-200/70 p-8 max-w-md mx-auto shadow-sm">
            <div className="w-12 h-12 bg-amber-50 text-[#815854] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-stone-900">Produk Tidak Ditemukan</h3>
            <p className="text-stone-500 text-xs mt-1">Coba kata kunci lain atau pilih kategori lain.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setKategoriAktif("Semua");
              }}
              className="mt-5 px-5 py-2.5 bg-[#815854] hover:bg-[#6A4643] text-white rounded-xl text-xs font-semibold transition"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        )}
      </main>

      {/* FLOATING WHATSAPP BUTTON */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href={urlWATanyaUmum}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 bg-[#1B4D3E] hover:bg-[#12362B] text-white px-5 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
        >
          <MessageCircle className="w-4 h-4 fill-current text-emerald-300" />
          <span className="text-xs font-bold tracking-wide">Hubungi Penjual</span>
        </a>
      </div>

      {/* FOOTER INFORMASI */}
      <footer className="border-t border-stone-200/80 bg-white py-10 mt-12">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-stone-500">
          <div>
            <h4 className="font-bold text-stone-900 text-sm mb-0.5">Toko Mas Haris</h4>
            <p className="flex items-center gap-1.5 text-stone-600">
              <MapPin className="w-3.5 h-3.5 text-[#815854] shrink-0" />
              Desa Batursari, Mranggen, Demak
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-[11px] text-stone-400 border-t md:border-t-0 border-stone-100 pt-4 md:pt-0 w-full md:w-auto justify-between">
            <p>© 2026 Toko Mas Haris • Digital Catalog UMKM</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
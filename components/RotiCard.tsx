"use client";

import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

export default function RotiCard({ produk, nomorWA }) {
  const [jumlah, setJumlah] = useState(1);

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);
  };

  const totalHarga = produk.harga * jumlah;

  const pesanWA = `Halo Toko Mas Haris, saya mau pesan:\n- *${produk.nama}* (${jumlah} porsi)\nTotal: *${formatRupiah(totalHarga)}*\n\nApakah stoknya ready?`;
  const urlWA = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesanWA)}`;

  return (
    <div className="bg-white rounded-3xl border border-stone-200/80 overflow-hidden flex flex-col justify-between hover:border-amber-700/30 hover:shadow-xl hover:shadow-stone-900/5 transition-all duration-300 group">
      <div>
        {/* GAMBAR PRODUK */}
        <div className="relative h-52 bg-stone-100 overflow-hidden">
          <img
            src={produk.gambar}
            alt={produk.nama}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <span className="absolute top-3.5 left-3.5 text-[10px] font-bold tracking-wider uppercase bg-white/90 text-stone-900 px-3 py-1 rounded-full backdrop-blur-md shadow-xs border border-white/40">
            {produk.kategori}
          </span>
        </div>

        {/* DETAIL PRODUK */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-bold text-[#1F1B18] leading-snug group-hover:text-amber-800 transition-colors">
              {produk.nama}
            </h3>
            <span className="text-xs font-extrabold text-amber-900 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-xl whitespace-nowrap">
              {formatRupiah(produk.harga)}
            </span>
          </div>

          <p className="text-stone-500 text-xs mt-2 line-clamp-2 leading-relaxed">
            {produk.deskripsi}
          </p>

          {/* PORSI STEPPER */}
          <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
              Porsi
            </span>
            <div className="flex items-center bg-stone-50 border border-stone-200/80 rounded-xl p-1">
              <button
                onClick={() => setJumlah(Math.max(1, jumlah - 1))}
                className="w-7 h-7 flex items-center justify-center bg-white hover:bg-stone-100 text-stone-700 rounded-lg text-xs transition border border-stone-200 shadow-xs disabled:opacity-40"
                disabled={jumlah <= 1}
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-8 text-center text-xs font-bold text-stone-900">
                {jumlah}
              </span>
              <button
                onClick={() => setJumlah(jumlah + 1)}
                className="w-7 h-7 flex items-center justify-center bg-white hover:bg-stone-100 text-stone-700 rounded-lg text-xs transition border border-stone-200 shadow-xs"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* TOMBOL ORDER WHATSAPP */}
      <div className="p-6 pt-0">
        <a
          href={urlWA}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[#1B4D3E] hover:bg-[#12362B] text-white text-xs font-bold py-3.5 rounded-2xl transition flex items-center justify-center gap-2 shadow-xs active:scale-[0.98]"
        >
          <MessageCircle className="w-4 h-4 fill-current text-emerald-300" />
          <span>Pesan via WA</span>
          <span className="text-[10px] opacity-75 font-normal">
            ({formatRupiah(totalHarga)})
          </span>
        </a>
      </div>
    </div>
  );
}
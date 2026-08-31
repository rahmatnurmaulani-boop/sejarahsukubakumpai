import React from "react";
import { BookOpen, ArrowRight, Target } from "lucide-react";

export default function Hero() {
  return (
    /* HERO SECTION (WARNA DIHARMONISASIKAN) */
    <section className="relative bg-gradient-to-br from-red-950 via-stone-900 to-stone-950 text-white py-20 px-4 sm:px-6 overflow-hidden border-b-4 border-amber-500">
      {/* Ornamen Latar Halus */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
        {/* Badge Kurikulum */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-semibold tracking-wide shadow-sm">
          <BookOpen className="w-4 h-4" />
          <span>Panduan Kurikulum Muatan Lokal Kalteng 2024</span>
        </div>

        {/* Judul Utama */}
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
          Meneladani Sikap Sosial & Kearifan Suku{" "}
          <span className="text-amber-400 drop-shadow-sm">Dayak Bakumpai</span>
        </h2>

        {/* Deskripsi */}
        <p className="max-w-2xl mx-auto text-stone-300 text-sm sm:text-base leading-relaxed">
          Pelajari sejarah subetnis Dayak di sepanjang tepian Sungai Barito,
          selami filosofi luhur{" "}
          <em className="text-amber-200 not-italic font-semibold">
            Belom Bahadat
          </em>{" "}
          &amp;{" "}
          <em className="text-amber-200 not-italic font-semibold">
            Falsafah Huma Betang
          </em>
          , serta telaah karakter moral melalui fabel tradisional.
        </p>

        {/* Tombol Aksi yang Selaras */}
        <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
          {/* Tombol Utama */}
          <a
            href="#sejarah"
            className="px-7 py-3.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm hover:bg-amber-400 shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition duration-200 flex items-center space-x-2"
          >
            <span>Mulai Belajar</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Tombol Sekunder */}
          <a
            href="#kuis"
            className="px-7 py-3.5 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-amber-300 border border-amber-500/40 hover:border-amber-400 font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition duration-200 flex items-center space-x-2"
          >
            <span>Uji Pemahaman</span>
            <Target className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

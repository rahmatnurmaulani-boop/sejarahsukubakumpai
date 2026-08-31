import React from "react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 text-xs py-8 border-t border-stone-800">
      <div className="max-w-5xl mx-auto px-4 text-center space-y-2">
        <p className="text-stone-300 font-semibold">
          Media Pembelajaran Interaktif Muatan Lokal Kalimantan Tengah
        </p>
        <p>
          Berdasarkan Panduan Kurikulum Mulok Kalteng 2024 & Kajian Nilai Sosial
          Fabel Dayak Bakumpai.
        </p>
        <p className="text-stone-500 pt-2">
          &copy; Dikembangkan untuk Pembelajaran Aktif Guru & Peserta Didik
          Kalteng.
        </p>
      </div>
    </footer>
  );
}

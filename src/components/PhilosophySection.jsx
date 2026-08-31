import React from "react";
import { Sparkles, Home, Bird, CheckCircle2 } from "lucide-react";

export default function PhilosophySection() {
  return (
    <section id="falsafah" className="bg-stone-100 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-dayak-gold font-bold text-xs uppercase tracking-widest">
            Bagian 2
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Falsafah Luhur: Belom Bahadat & Huma Betang
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Prinsip dasar yang membimbing interaksi manusia Dayak terhadap Sang
            Pencipta, alam semesta, dan sesama.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between hover:-translate-y-1 transition duration-300">
            <div>
              <div className="w-12 h-12 rounded-xl bg-red-100 text-dayak-red flex items-center justify-center text-xl mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Belom Bahadat
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Bermakna <strong>"Hidup Beradat"</strong>. Menjadi manusia yang
                utuh dengan memegang tiga pilar sikap dasar:
              </p>
              <ul className="space-y-2 text-xs text-gray-700">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Sikap Sembah kepada Sang Pencipta</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Sikap Hormat terhadap Alam & Satwa</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Sikap Sopan Santun kepada Sesama Manusia</span>
                </li>
              </ul>
            </div>
            <span className="text-[11px] font-semibold text-dayak-red bg-red-50 px-3 py-1 rounded-md inline-block mt-4">
              Pilar Kemanusiaan Luhur
            </span>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between hover:-translate-y-1 transition duration-300">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-dayak-gold flex items-center justify-center text-xl mb-4">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Falsafah Huma Betang
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Rumah adat panjang yang mencerminkan 4 pilar utama:
              </p>
              <ul className="space-y-1.5 text-xs text-gray-700 mb-4">
                <li>
                  • <strong>Kerukunan & Toleransi</strong> dalam keberagaman.
                </li>
                <li>
                  • <strong>Musyawarah Mufakat</strong> menyelesaikan masalah.
                </li>
                <li>
                  • <strong>Kesetaraan Gender</strong> dan hak asasi.
                </li>
                <li>
                  • <strong>Gotong Royong</strong> serta pendekatan damai.
                </li>
              </ul>
            </div>
            <span className="text-[11px] font-semibold text-dayak-gold bg-amber-50 px-3 py-1 rounded-md inline-block">
              "Berat sama dipikul, ringan sama dijinjing"
            </span>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between hover:-translate-y-1 transition duration-300">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-dayak-green flex items-center justify-center text-xl mb-4">
                <Bird className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Dandang Tingang
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Simbol burung Tingang mewakili perjalanan suci manusia sebelum
                lahir hingga setelah kematian. Menjadi simbol pengingat agar
                manusia senantiasa saling memanusiakan dan melindungi kehidupan.
              </p>
            </div>
            <span className="text-[11px] font-semibold text-dayak-green bg-emerald-50 px-3 py-1 rounded-md inline-block">
              Simbol Kemuliaan & Pengurus Alam
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

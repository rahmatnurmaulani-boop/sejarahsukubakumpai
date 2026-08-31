import React from "react";
import { Waves, ArrowRight, Info } from "lucide-react";

export default function HistorySection() {
  return (
    <section id="sejarah" className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-dayak-red font-bold text-xs uppercase tracking-widest">
          Bagian 1
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
          Asal-Usul & Geografi Dayak Bakumpai
        </h2>
        <p className="text-gray-600 text-sm mt-2">
          Mengenal akar rumpun budaya subetnis Dayak Ngaju di Daerah Aliran
          Sungai (DAS) Barito.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-dayak-gold transition">
            <div className="flex items-center space-x-3 mb-2">
              <span className="px-2.5 py-1 rounded-md bg-amber-100 text-dayak-gold text-xs font-bold">
                Etimologi
              </span>
              <h4 className="font-bold text-gray-800">Arti Nama "Bakumpai"</h4>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Berasal dari kata <strong>Ba</strong> (bahasa Banjar:{" "}
              <em>memiliki</em>) dan <strong>Kumpai</strong> (artinya{" "}
              <em>rumput</em>). Menunjukkan masyarakat yang mendiami tepian
              sungai subur yang banyak ditumbuhi rumput air.
            </p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-dayak-gold transition">
            <div className="flex items-center space-x-3 mb-2">
              <span className="px-2.5 py-1 rounded-md bg-red-100 text-dayak-red text-xs font-bold">
                Subetnis
              </span>
              <h4 className="font-bold text-gray-800">
                Rumpun Dayak Ngaju & Pengaruh Islam
              </h4>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Suku Dayak Bakumpai merupakan salah satu subetnis Dayak Ngaju yang
              mayoritas memeluk agama Islam. Pengaruh Islam berpadu harmonis
              dalam sistem kemasyarakatan, adat, dan etika sosialnya.
            </p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-dayak-gold transition">
            <div className="flex items-center space-x-3 mb-2">
              <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-dayak-green text-xs font-bold">
                Persebaran
              </span>
              <h4 className="font-bold text-gray-800">
                Sepanjang Daerah Aliran Sungai Barito
              </h4>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Mendiami tepian aliran sungai Barito dari Marabahan (Kalsel)
              melintasi wilayah Kalimantan Tengah hingga Puruk Cahu, Kabupaten
              Murung Raya.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-stone-900 to-stone-800 p-6 rounded-3xl text-white shadow-xl flex flex-col justify-between h-full border border-stone-700">
          <div>
            <div className="flex items-center justify-between border-b border-stone-700 pb-3 mb-4">
              <span className="text-xs font-mono text-dayak-gold flex items-center gap-1">
                <Waves className="w-4 h-4" /> DAS BARITO GEOCULTURE
              </span>
              <span className="text-xs bg-stone-700 px-2 py-0.5 rounded">
                Fakta Budaya
              </span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-amber-200">
              Sungai: Urat Nadi Peradaban Dayak Bakumpai
            </h3>
            <p className="text-sm text-stone-300 leading-relaxed mb-4">
              Kehidupan masyarakat Bakumpai sangat erat dengan air dan perahu
              (jukung). Sungai bukan hanya sarana transportasi dan niaga,
              melainkan juga ruang interaksi sosial, tradisi mandi di tepian
              sungai, dan ruang hidup kebudayaan.
            </p>
            <div className="p-4 bg-stone-800/80 rounded-xl border border-stone-700 space-y-2">
              <div className="text-xs text-stone-400 font-bold uppercase">
                Rentang Jalur Pemukiman:
              </div>
              <div className="flex items-center justify-between text-xs text-gray-200">
                <span>Hilir: Marabahan (Batola)</span>
                <ArrowRight className="w-4 h-4 text-dayak-gold" />
                <span>Hulu: Puruk Cahu (Murung Raya)</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-stone-700 text-xs text-stone-400 flex items-center space-x-2">
            <Info className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Kawasan Marabahan juga dikenal melahirkan ulama-ulama besar
              penyebar ajaran Islam di tanah Dayak.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

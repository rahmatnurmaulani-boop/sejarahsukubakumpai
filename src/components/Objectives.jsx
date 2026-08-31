import React from "react";
import { MapPin, ScrollText, Palette } from "lucide-react";

export default function Objectives() {
  return (
    <section id="tujuan" className="max-w-5xl mx-auto px-4 -mt-8 relative z-10">
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 grid md:grid-cols-3 gap-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-dayak-red flex items-center justify-center text-xl shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">
              1. Kenali Identitas & Sejarah
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Memahami etimologi nama, wilayah persebaran DAS Barito, dan
              eksistensi Dayak Bakumpai.
            </p>
          </div>
        </div>
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-dayak-gold flex items-center justify-center text-xl shrink-0">
            <ScrollText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">
              2. Analisis Nilai Fabel
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Mengevaluasi sikap anti-dendam, inovasi, musyawarah mufakat, dan
              kepedulian lingkungan.
            </p>
          </div>
        </div>
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-dayak-green flex items-center justify-center text-xl shrink-0">
            <Palette className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">
              3. Kreasi Infografis
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Memvisualisasikan kearifan lokal Dayak Bakumpai & Huma Betang
              dalam media infografis digital.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

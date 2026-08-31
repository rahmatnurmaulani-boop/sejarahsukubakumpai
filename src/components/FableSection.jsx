import React, { useState } from "react";
import { fablesData } from "../data/cultureData";
import { PawPrint, Bird, Check, Quote } from "lucide-react";

export default function FableSection() {
  const [activeTab, setActiveTab] = useState("fabel1");
  const currentFable = fablesData[activeTab];

  return (
    <section id="fabel" className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-dayak-red font-bold text-xs uppercase tracking-widest">
          Bagian 3
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
          Bedah Nilai Sosial dalam Fabel Dayak Bakumpai
        </h2>
        <p className="text-gray-600 text-sm mt-2">
          Klik tab cerita untuk menelaah kutipan fabel dan ajaran karakter yang
          terkandung di dalamnya.
        </p>
      </div>

      <div className="flex justify-center space-x-3 mb-8">
        <button
          onClick={() => setActiveTab("fabel1")}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center space-x-2 ${
            activeTab === "fabel1"
              ? "bg-dayak-red text-white shadow-md"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
          }`}
        >
          <PawPrint className="w-4 h-4" />
          <span>1. Terperangkap dalam Mulut Kera</span>
        </button>
        <button
          onClick={() => setActiveTab("fabel2")}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center space-x-2 ${
            activeTab === "fabel2"
              ? "bg-dayak-red text-white shadow-md"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
          }`}
        >
          <Bird className="w-4 h-4" />
          <span>2. Kisah Burung Ranggang Tutup</span>
        </button>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm transition">
        <div className="border-b border-gray-100 pb-4 mb-6 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              Fabel: "{currentFable.title}"
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {currentFable.characters}
            </p>
          </div>
          <span className="px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold">
            {currentFable.moralValues.length} Sikap Luhur
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="p-4 bg-amber-50/70 border-l-4 border-dayak-gold rounded-r-xl">
              <span className="text-xs font-bold text-amber-900 block mb-1 flex items-center gap-1">
                <Quote className="w-3.5 h-3.5" /> {currentFable.quote1.label}
              </span>
              <blockquote className="italic text-xs text-gray-700 leading-relaxed">
                {currentFable.quote1.text}
              </blockquote>
            </div>

            <div className="p-4 bg-blue-50/70 border-l-4 border-blue-500 rounded-r-xl">
              <span className="text-xs font-bold text-blue-900 block mb-1 flex items-center gap-1">
                <Quote className="w-3.5 h-3.5" /> {currentFable.quote2.label}
              </span>
              <blockquote className="italic text-xs text-gray-700 leading-relaxed">
                {currentFable.quote2.text}
              </blockquote>
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Nilai Karakter & Refleksi Sosial:
            </h4>
            {currentFable.moralValues.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-3 p-2.5 bg-gray-50 rounded-xl"
              >
                <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <div className="text-xs">
                  <strong className="text-gray-900">{item.title}: </strong>
                  <span className="text-gray-600">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

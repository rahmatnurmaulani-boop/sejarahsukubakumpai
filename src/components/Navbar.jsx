import React from "react";
import { Feather } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-dayak-red text-white flex items-center justify-center shadow-md">
            <Feather className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-gray-900 leading-tight">
              E-Modul Mulok Kalteng
            </h1>
            <p className="text-xs text-dayak-gold font-semibold tracking-wide">
              Kearifan Suku Dayak Bakumpai
            </p>
          </div>
        </div>
        <nav className="hidden md:flex space-x-6 text-sm font-semibold text-gray-600">
          <a href="#tujuan" className="hover:text-dayak-red transition">
            Tujuan
          </a>
          <a href="#sejarah" className="hover:text-dayak-red transition">
            Sejarah & DAS Barito
          </a>
          <a href="#falsafah" className="hover:text-dayak-red transition">
            Falsafah Hidup
          </a>
          <a href="#fabel" className="hover:text-dayak-red transition">
            Bedah Fabel
          </a>
          <a href="#kuis" className="hover:text-dayak-red transition">
            Kuis
          </a>
          <a
            href="#tugas"
            className="px-3 py-1.5 rounded-lg bg-dayak-red text-white hover:bg-red-800 transition"
          >
            Tugas Infografis
          </a>
        </nav>
      </div>
    </header>
  );
}

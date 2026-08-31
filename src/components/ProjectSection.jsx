import React, { useState } from "react";
import { Copy, Check, ClipboardCheck } from "lucide-react";

export default function ProjectSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const templateText = `[RANCANGAN STRUKTUR INFOGRAFIS KEARIFAN DAYAK BAKUMPAI]
Tema Proyek Terpilih: Falsafah Huma Betang dalam Kehidupan Sekolah dan Masyarakat Modern

1. IDENTITAS & GEOGRAFI:
   - Suku Dayak Bakumpai (Subetnis Dayak Ngaju beragama Islam).
   - Mendiami wilayah DAS Barito (Marabahan hingga Puruk Cahu).
   - Ba (memiliki) + Kumpai (rumput).

2. 4 PILAR FALSAFAH HUMA BETANG:
   - Kerukunan & Toleransi dalam kemajemukan.
   - Musyawarah Mufakat menyelesaikan silang pendapat.
   - Gotong Royong / Solidaritas ("Berat sama dipikul, ringan sama dijinjing").
   - Kesetaraan Gender dan antikekerasan.

3. NILAI MORAL FABEL BAKUMPAI:
   - Fabel "Mulut Kera": Berpikir jernih, hindari olok-olok, wajib inovatif.
   - Fabel "Ranggang Tutup": Menjaga ekosistem alam, menolak iri dengki.

4. AKSI NYATA DI SEKOLAH:
   - Bergotong royong membersihkan kelas tanpa membedakan latar belakang.
   - Menyelesaikan perselisihan pertemanan melalui dialog damai.
   - Menghormati barang milik kawan dengan selalu meminta izin.

Dibuat oleh: [Nama Siswa / Kelompok] - Kelas: [Kelas]`;

    navigator.clipboard.writeText(templateText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <section id="tugas" className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-dayak-red font-bold text-xs uppercase tracking-widest">
          Tugas Proyek Siswa
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
          Pembuatan Infografis Edukatif
        </h2>
        <p className="text-gray-600 text-sm mt-2">
          Tuangkan pemahaman Anda mengenai sejarah, falsafah, dan nilai fabel
          Dayak Bakumpai ke dalam media visual kreatif.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-gray-900 border-b pb-3">
            Petunjuk Pengerjaan Proyek
          </h3>

          <div className="space-y-4 text-xs sm:text-sm text-gray-700">
            <div className="flex items-start space-x-3">
              <span className="w-6 h-6 rounded-full bg-red-100 text-dayak-red flex items-center justify-center font-bold text-xs shrink-0">
                1
              </span>
              <p>
                <strong>Pilihan Tema Utama (Pilih salah satu):</strong>
                <br />• <strong>Tema A (Utama):</strong>{" "}
                <em>Falsafah Huma Betang</em> dalam Kehidupan Sekolah dan
                Masyarakat Modern.
                <br />• <strong>Tema B:</strong> Pesan Moral dan Etos Kerja
                dalam Fabel Dayak Bakumpai.
                <br />• <strong>Tema C:</strong> Pelestarian Keseimbangan
                Ekosistem Hutan Berdasarkan Kisah Burung Ranggang Tutup.
              </p>
            </div>

            <div className="flex items-start space-x-3">
              <span className="w-6 h-6 rounded-full bg-red-100 text-dayak-red flex items-center justify-center font-bold text-xs shrink-0">
                2
              </span>
              <p>
                <strong>Komponen Wajib Infografis:</strong> Judul Menarik,
                Profil Singkat Dayak Bakumpai (DAS Barito), Poin Kunci
                Falsafah/Fabel, 2-3 Contoh Aksi Nyata Pelajar Hari Ini, serta
                Ornamen/Ilustrasi Motif Khas Dayak Kalteng.
              </p>
            </div>

            <div className="flex items-start space-x-3">
              <span className="w-6 h-6 rounded-full bg-red-100 text-dayak-red flex items-center justify-center font-bold text-xs shrink-0">
                3
              </span>
              <p>
                <strong>Media Pembuatan:</strong> Canva, Adobe Express,
                CorelDraw, Figma, atau gambar manual rapi di kertas gambar
                A3/karton manila.
              </p>
            </div>
          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-amber-900">
                Kerangka Teks Infografis (Tema A: Huma Betang)
              </h4>
              <p className="text-[11px] text-amber-700">
                Salin draf teks terstruktur ini sebagai panduan isi desain
                infografis Anda.
              </p>
            </div>
            <button
              onClick={handleCopy}
              className="px-3.5 py-2 rounded-lg bg-dayak-gold text-stone-950 font-bold text-xs hover:bg-amber-400 transition flex items-center space-x-1.5 shrink-0"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-900" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>{copied ? "Draf Tersalin!" : "Salin Draf Teks"}</span>
            </button>
          </div>
        </div>

        <div className="bg-stone-50 p-6 rounded-3xl border border-gray-200 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center space-x-2">
              <ClipboardCheck className="w-4 h-4 text-dayak-red" />
              <span>Rubrik Penilaian</span>
            </h3>
            <ul className="space-y-3 text-xs text-gray-600">
              <li className="p-2.5 bg-white rounded-xl border border-gray-200">
                <strong className="text-gray-900 block mb-0.5">
                  Akurasi Nilai & Sejarah (35%)
                </strong>
                Kebenaran data asal-usul, pemahaman pilar Huma Betang, dan nilai
                fabel.
              </li>
              <li className="p-2.5 bg-white rounded-xl border border-gray-200">
                <strong className="text-gray-900 block mb-0.5">
                  Kreativitas Visual (35%)
                </strong>
                Kerapian tata letak, hierarki font, estetika warna, dan
                ilustrasi Dayak.
              </li>
              <li className="p-2.5 bg-white rounded-xl border border-gray-200">
                <strong className="text-gray-900 block mb-0.5">
                  Aksi Nyata Pelajar (30%)
                </strong>
                Kontekstualisasi sikap toleransi, musyawarah, dan gotong royong
                di sekolah.
              </li>
            </ul>
          </div>
          <div className="text-[11px] text-gray-500 text-center mt-4">
            Kumpulkan hasil karya dalam format JPG/PDF kepada guru pengampu
            Muatan Lokal.
          </div>
        </div>
      </div>
    </section>
  );
}

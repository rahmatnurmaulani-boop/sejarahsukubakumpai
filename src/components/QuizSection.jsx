import React, { useState } from "react";
import { quizQuestions } from "../data/cultureData";
import {
  Award,
  CheckCircle,
  XCircle,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

export default function QuizSection() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = quizQuestions[currentIdx];

  const handleSelectOption = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correct) {
      setScore((prev) => prev + 25);
    }
  };

  const handleNext = () => {
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsFinished(false);
  };

  return (
    <section
      id="kuis"
      className="bg-gradient-to-b from-stone-900 to-stone-950 py-16 px-4 text-white"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <span className="px-3 py-1 rounded-full bg-dayak-gold/20 text-dayak-gold text-xs font-bold uppercase">
            Evaluasi Mandiri Siswa
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
            Kuis Interaktif Sikap Sosial Dayak Bakumpai
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm mt-1">
            Uji pemahaman konsep sejarah, falsafah, dan nilai moral fabel
            daerah.
          </p>
        </div>

        {!isFinished ? (
          <div className="bg-stone-800/90 border border-stone-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div>
              <div className="flex justify-between items-center text-xs text-dayak-gold font-bold mb-3">
                <span>
                  Pertanyaan {currentIdx + 1} dari {quizQuestions.length}
                </span>
                <span>Skor Sementara: {score}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-100 mb-4 leading-snug">
                {currentQ.question}
              </h3>

              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  let btnStyle =
                    "bg-stone-700/60 border-stone-600 text-stone-200 hover:bg-stone-700";
                  if (isAnswered) {
                    if (idx === currentQ.correct) {
                      btnStyle =
                        "bg-emerald-900/80 border-emerald-500 text-emerald-200 font-bold";
                    } else if (idx === selectedOption) {
                      btnStyle = "bg-rose-900/80 border-rose-500 text-rose-200";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-center space-x-3 ${btnStyle}`}
                    >
                      <span className="w-6 h-6 rounded-lg bg-stone-800 text-dayak-gold font-bold text-xs flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-4 p-4 rounded-xl text-xs sm:text-sm leading-relaxed border flex items-start gap-2 ${
                    selectedOption === currentQ.correct
                      ? "bg-emerald-900/40 border-emerald-600 text-emerald-300"
                      : "bg-rose-900/40 border-rose-600 text-rose-300"
                  }`}
                >
                  {selectedOption === currentQ.correct ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <strong className="block mb-0.5">
                      {selectedOption === currentQ.correct
                        ? "Jawaban Tepat!"
                        : "Jawaban Kurang Tepat."}
                    </strong>
                    {currentQ.explanation}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-stone-700 flex justify-end">
              {isAnswered && (
                <button
                  onClick={handleNext}
                  className="px-5 py-2 rounded-xl bg-dayak-gold text-stone-950 font-bold text-xs hover:bg-amber-400 transition flex items-center gap-1.5"
                >
                  <span>
                    {currentIdx < quizQuestions.length - 1
                      ? "Pertanyaan Berikutnya"
                      : "Lihat Hasil Nilai"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-stone-800 border border-stone-700 rounded-3xl p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-dayak-gold/20 text-dayak-gold flex items-center justify-center text-3xl mx-auto">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              Evaluasi Pembelajaran Selesai!
            </h3>
            <p className="text-stone-300 text-sm">
              Anda memperoleh nilai akhir{" "}
              <strong className="text-dayak-gold text-lg">{score}</strong> dari
              total 100 poin. Terus lestarikan dan amalkan falsafah luhur Dayak
              Bakumpai!
            </p>
            <button
              onClick={handleRestart}
              className="px-6 py-2.5 rounded-xl bg-dayak-red text-white font-bold text-xs hover:bg-red-700 transition inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

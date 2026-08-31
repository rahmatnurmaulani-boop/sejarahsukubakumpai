import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Objectives from "./components/Objectives";
import HistorySection from "./components/HistorySection";
import PhilosophySection from "./components/PhilosophySection";
import FableSection from "./components/FableSection";
import QuizSection from "./components/QuizSection";
import ProjectSection from "./components/ProjectSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Hero />
        <Objectives />
        <HistorySection />
        <PhilosophySection />
        <FableSection />
        <QuizSection />
        <ProjectSection />
      </main>
      <Footer />
    </div>
  );
}

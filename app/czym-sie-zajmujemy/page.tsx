import type { Metadata } from "next";
import About from "../components/About";
import Estimate from "../components/Estimate";
import Footer from "../components/Footer";
import Header from "../components/Header";

// Окрема сторінка «Czym się zajmujemy» (посилання з футера, колонка «Strona»).
export const metadata: Metadata = {
  title: "Czym się zajmujemy",
  description: "Montaż mebli, złota rączka i remont kosmetyczny w Warszawie. Jedna ekipa do wszystkich drobnych prac w domu.",
  alternates: { canonical: "/czym-sie-zajmujemy" },
  openGraph: { url: "/czym-sie-zajmujemy", title: "Czym się zajmujemy — Czas na Majstra", description: "Montaż mebli, złota rączka i remont kosmetyczny w Warszawie. Jedna ekipa do wszystkich drobnych prac w domu." },
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <About page />
        <Estimate />
      </main>
      <Footer />
    </>
  );
}

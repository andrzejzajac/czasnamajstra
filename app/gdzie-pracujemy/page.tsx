import type { Metadata } from "next";
import Districts from "../components/Districts";
import Estimate from "../components/Estimate";
import Footer from "../components/Footer";
import Header from "../components/Header";

// Окрема сторінка «Gdzie pracujemy» (посилання з футера, колонка «Strona»).
export const metadata: Metadata = {
  title: "Gdzie pracujemy",
  description: "Dzielnice Warszawy, do których dojeżdżamy: montaż mebli, drobne naprawy i remont kosmetyczny u Ciebie w domu.",
  alternates: { canonical: "/gdzie-pracujemy" },
  openGraph: { url: "/gdzie-pracujemy", title: "Gdzie pracujemy — Czas na Majstra", description: "Dzielnice Warszawy, do których dojeżdżamy: montaż mebli, drobne naprawy i remont kosmetyczny u Ciebie w domu." },
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <Districts page />
        <Estimate />
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Estimate from "../components/Estimate";
import Footer from "../components/Footer";
import Header from "../components/Header";

// Окрема сторінка «Zostaw swój numer» (посилання з футера, колонка «Strona»).
export const metadata: Metadata = {
  title: "Zostaw swój numer",
  description: "Zostaw numer telefonu — oddzwonimy i od razu podamy wycenę montażu mebli, drobnych napraw lub remontu kosmetycznego.",
  alternates: { canonical: "/zostaw-numer" },
  openGraph: { url: "/zostaw-numer", title: "Zostaw swój numer — Czas na Majstra", description: "Zostaw numer telefonu — oddzwonimy i od razu podamy wycenę montażu mebli, drobnych napraw lub remontu kosmetycznego." },
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <Estimate page />
      </main>
      <Footer />
    </>
  );
}

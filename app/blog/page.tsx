import type { Metadata } from "next";
import Blog from "../components/Blog";
import Estimate from "../components/Estimate";
import Footer from "../components/Footer";
import Header from "../components/Header";

const DESCRIPTION = "Porady o montażu mebli, drobnych naprawach i remoncie kosmetycznym w domu — od ekipy Czas na Majstra z Warszawy.";

// Сторінка /blog — усі статті.
export const metadata: Metadata = {
  title: "Blog",
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog", title: "Blog — Czas na Majstra", description: DESCRIPTION },
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Blog page />
        <Estimate />
      </main>
      <Footer />
    </>
  );
}

import About from "./components/About";
import Blog from "./components/Blog";
import Districts from "./components/Districts";
import Estimate from "./components/Estimate";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSlider from "./components/HeroSlider";
import { homeServicesJsonLd, jsonLdHtml } from "./lib/seo";

// Головна — шапка, слайдер із трьома послугами, блок «Czym się zajmujemy», райони з мапою, «Zostaw swój numer», блог і футер.
export default function Home() {
  return (
    <>
      {/* послуги для Google (schema.org) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(homeServicesJsonLd)} />
      <Header />
      <main id="main">
        <HeroSlider />
        <About />
        <Districts />
        <Estimate />
        <Blog />
      </main>
      <Footer />
    </>
  );
}

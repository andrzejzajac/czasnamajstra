import heroPhoto from "../public/hero-kuchnia-lampy.webp";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomeHero from "./components/HomeHero";
import LeadForm from "./components/LeadForm";
import ServiceCards from "./components/ServiceCards";
import { FAQ } from "./lib/faq";
import { faqJsonLd, homeServicesJsonLd, jsonLdHtml } from "./lib/seo";

// Головна — три послуги: montaż mebli, złota rączka, remonty kosmetyczne.
// Порядок: hero з кнопкою заявки → картки послуг → форма заявки → часті запитання.
export default function Home() {
  return (
    <>
      {/* послуги для Google (schema.org) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(homeServicesJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faqJsonLd(FAQ))} />
      <Header />
      <main id="main">
        <HomeHero
          first
          id="intro-title"
          photo={heroPhoto}
          alt="Biała kuchnia z wiszącymi lampami nad stołem i drewnianą podłogą"
          title="Majster do domu w Warszawie"
          cta={{ label: "Umów się", href: "#wycena" }}
        />
        <ServiceCards />
        <LeadForm />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

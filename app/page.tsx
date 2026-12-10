import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroLead from "./components/HeroLead";
import LeadForm from "./components/LeadForm";
import MobileBar from "./components/MobileBar";
import ServiceCards from "./components/ServiceCards";
import { FAQ } from "./lib/faq";
import { faqJsonLd, homeServicesJsonLd, jsonLdHtml } from "./lib/seo";

// Головна — три послуги: montaż mebli, złota rączka, remonty kosmetyczne.
// Порядок: перший екран з формою заявки → список послуг → ще одна форма → часті запитання.
// Без фото — усе веде до заявки або дзвінка; на телефоні внизу завжди панель «Zadzwoń / Zamów».
export default function Home() {
  return (
    <>
      {/* послуги для Google (schema.org) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(homeServicesJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faqJsonLd(FAQ))} />
      <Header />
      <main id="main">
        <HeroLead />
        <ServiceCards />
        <LeadForm />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

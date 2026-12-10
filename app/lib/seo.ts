// Спільні дані фірми для SEO: адреса сайту, контакти і розмітка schema.org (JSON-LD),
// з якої Google розуміє, що це місцева фірма у Варшаві (послуги майстра).
import { HOME_SERVICES, type Service } from "./services";

export const SITE_URL = "https://czasnamajstra.com";
export const SITE_NAME = "Czas na Majstra";
export const PHONE = "+48 793 651 242";

// Райони Варшави, де працюємо.
export const DISTRICTS = [
  "Śródmieście",
  "Wola",
  "Żoliborz",
  "Bemowo",
  "Ochota",
  "Mokotów",
  "Włochy",
  "Ursus",
  "Praga-Północ",
  "Praga-Południe",
];

export const BUSINESS_ID = `${SITE_URL}/#business`;

// Фірма — додається на всі сторінки (через layout).
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": BUSINESS_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/opengraph-image.jpg`,
      description:
        "Montaż mebli, złota rączka i remonty kosmetyczne w Warszawie.",
      telephone: "+48793651242",
      currenciesAccepted: "PLN",
      address: {
        "@type": "PostalAddress",
        // TODO: додати номер будинку й поштовий індекс, коли будуть
        streetAddress: "ul. Jana Kazimierza",
        addressLocality: "Warszawa",
        addressRegion: "mazowieckie",
        addressCountry: "PL",
      },
      areaServed: DISTRICTS.map((name) => ({
        "@type": "AdministrativeArea",
        name: `${name}, Warszawa`,
        containedInPlace: { "@type": "City", name: "Warszawa" },
      })),
      sameAs: ["https://www.instagram.com/czasnamajstra"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "pl-PL",
      publisher: { "@id": BUSINESS_ID },
    },
  ],
};

// Послуги на головній: montaż mebli, złota rączka, remonty kosmetyczne.
export const homeServicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/#uslugi`,
  name: "Montaż mebli, złota rączka i remonty kosmetyczne w Warszawie",
  serviceType: "Złota rączka",
  provider: { "@id": BUSINESS_ID },
  areaServed: { "@type": "City", name: "Warszawa" },
  url: SITE_URL,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Usługi",
    itemListElement: HOME_SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.text, url: `${SITE_URL}/${s.slug}` },
    })),
  },
};

// Одна послуга — для її окремої сторінки (/montaz-mebli …).
export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/${service.slug}#usluga`,
    name: `${service.name} w Warszawie`,
    serviceType: service.name,
    description: service.intro.join(" "),
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Warszawa" },
    url: `${SITE_URL}/${service.slug}`,
  };
}

// Вставка JSON-LD у сторінку: екрануємо «<», щоб текст не зміг закрити тег <script>.
export function jsonLdHtml(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

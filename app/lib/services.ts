import type { StaticImageData } from "next/image";
import montazPhoto from "../../public/slide-montaz-mebli.webp";
import remontPhoto from "../../public/slide-remont-kosmetyczny.webp";
import raczkaPhoto from "../../public/slide-zlota-raczka.webp";

// Послуги — одне джерело для слайдера, блоку «Czym się zajmujemy», окремих сторінок послуг,
// футера й SEO-розмітки.
//   slug  — адреса сторінки послуги (/montaz-mebli …)
//   short — опис на слайдері, до 30 символів
//   text  — одне речення для SEO-розмітки
//   intro — опис на сторінці послуги, по абзацах
//   items — що саме робимо (список на головній і на сторінці послуги)
//   seo   — опис сторінки для Google (до ~160 символів)
export type Service = {
  slug: string;
  name: string;
  short: string;
  text: string;
  intro: string[];
  items: string[];
  seo: string;
  photo: StaticImageData;
  alt: string;
};

export const HOME_SERVICES: Service[] = [
  {
    slug: "montaz-mebli",
    name: "Montaż mebli",
    short: "Szafy, kuchnie, łóżka, półki",
    text: "Składamy i montujemy meble: szafy, kuchnie, łóżka, półki.",
    intro: [
      "Składamy i montujemy meble kuchenne: wieszamy szafki górne, ustawiamy i poziomujemy dolne, montujemy blaty, fronty, uchwyty i cokoły. Podłączamy zlewozmywak i wbudowujemy sprzęt AGD w zabudowę.",
      "Składamy szafy i garderoby, także na wymiar i z drzwiami przesuwnymi, a do tego łóżka, komody, regały i biurka. Wieszamy półki i szafki wiszące, mocując je odpowiednio do rodzaju ściany.",
      "Na koniec regulujemy drzwi, szuflady i zawiasy, żeby wszystko równo się zamykało, i zabieramy po sobie kartony.",
    ],
    items: ["Meble kuchenne", "Szafy i garderoby", "Łóżka, komody i regały", "Półki i szafki wiszące"],
    seo: "Montaż mebli w Warszawie: meble kuchenne, szafy, garderoby, łóżka, komody i półki. Wycena od razu — zostaw numer lub zadzwoń.",
    photo: montazPhoto,
    alt: "Jasna kuchnia z szarymi szafkami, drewnianymi frontami i rośliną",
  },
  {
    slug: "zlota-raczka",
    name: "Złota rączka",
    short: "Drobne naprawy w Twoim domu",
    text: "Drobne naprawy w domu: wiercenie, wieszanie, wymiana, regulacja.",
    intro: [
      "Drobne prace w domu, na które zwykle brakuje czasu albo narzędzi. Wieszamy półki, lustra, obrazy, karnisze i rolety, wiercąc w betonie, cegle i płycie g-k.",
      "Montujemy telewizory na ścianie razem z uchwytem, chowamy kable, instalujemy kamery i drobny osprzęt. Regulujemy drzwi, zawiasy i okucia, wymieniamy klamki i zamki.",
      "Wystarczy jedna wizyta, żeby załatwić całą listę drobnych spraw — bez szukania kilku fachowców.",
    ],
    items: ["Wieszanie półek, luster i karniszy", "Montaż telewizora na ścianie", "Regulacja drzwi i zawiasów", "Montaż kamer"],
    seo: "Złota rączka w Warszawie: wieszanie półek i luster, montaż telewizora, regulacja drzwi, montaż kamer. Wycena od razu.",
    photo: raczkaPhoto,
    alt: "Majster reguluje zawias szafki kuchennej, na blacie wkrętarka i poziomica",
  },
  {
    slug: "remont-kosmetyczny",
    name: "Remont kosmetyczny",
    short: "Malowanie i odświeżenie ścian",
    text: "Malowanie, szpachlowanie i odświeżenie mieszkania.",
    intro: [
      "Odświeżamy mieszkanie bez dużego remontu. Malujemy ściany i sufity, wcześniej zabezpieczając podłogi, meble i gniazdka.",
      "Szpachlujemy pęknięcia i ubytki, wyrównujemy ściany po starych kołkach i półkach, przygotowujemy powierzchnię pod malowanie.",
      "Pomagamy przygotować mieszkanie do wynajmu lub sprzedaży: drobne naprawy, malowanie i porządek po pracy w kilka dni.",
    ],
    items: ["Malowanie ścian i sufitów", "Szpachlowanie i naprawa ubytków", "Odświeżenie mieszkania przed wynajmem"],
    seo: "Remont kosmetyczny w Warszawie: malowanie ścian i sufitów, szpachlowanie, odświeżenie mieszkania przed wynajmem. Wycena od razu.",
    photo: remontPhoto,
    alt: "Majster maluje ścianę wałkiem, obok drabina i kuweta z farbą",
  },
];

export const serviceBySlug = (slug: string) => HOME_SERVICES.find((s) => s.slug === slug);

import type { StaticImageData } from "next/image";
import meblePhoto from "../../public/meble.webp";
import remontPhoto from "../../public/remont.webp";
import wkretarkaPhoto from "../../public/wycena-wkretarka.webp";

// Послуги на головній — одне джерело для карток, FAQ і SEO-розмітки.
export const HOME_SERVICES: {
  name: string;
  text: string;
  photo: StaticImageData;
  alt: string;
}[] = [
  {
    name: "Montaż mebli",
    text: "Składamy i montujemy meble: szafy, kuchnie, łóżka, półki.",
    photo: meblePhoto,
    alt: "Fotel z pomarańczową poduszką, pufa i szafka RTV w salonie",
  },
  {
    name: "Złota rączka",
    text: "Drobne naprawy w domu: wiercenie, wieszanie, wymiana, regulacja.",
    photo: wkretarkaPhoto,
    alt: "Akumulatorowa wkrętarka z bliska na ciemnym tle",
  },
  {
    name: "Remonty kosmetyczne",
    text: "Malowanie, szpachlowanie i odświeżenie mieszkania.",
    photo: remontPhoto,
    alt: "Mieszkanie w trakcie prac: drabina, wiadra i deski pod ścianą",
  },
];

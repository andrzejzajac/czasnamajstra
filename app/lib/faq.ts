// Часті запитання на головній — одне джерело і для блоку FAQ, і для розмітки FAQPage для Google.
import { DISTRICTS } from "./seo";

export const FAQ: { question: string; answer: string }[] = [
  {
    question: "Ile kosztuje usługa?",
    answer:
      "Cenę ustalamy na podstawie złożoności pracy, potrzebnych materiałów i czasu. Opisz, co trzeba zrobić — podamy wycenę przed rozpoczęciem prac. Za dojazd zazwyczaj nie pobieramy opłat.",
  },
  {
    question: "Jak zamówić majstra?",
    answer:
      "Zadzwoń albo zostaw imię i telefon w formularzu. Oddzwonimy, dopytamy o szczegóły i umówimy dogodny termin.",
  },
  {
    question: "Jak można zapłacić?",
    answer: "Gotówką, przelewem lub BLIKIEM.",
  },
  {
    question: "Gdzie pracujecie?",
    answer: `W Warszawie, w dzielnicach: ${DISTRICTS.join(", ")}.`,
  },
];

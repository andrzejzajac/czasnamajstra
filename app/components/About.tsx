import Link from "next/link";
import { HOME_SERVICES } from "../lib/services";

// Блок «Czym się zajmujemy»: зліва великий заголовок, справа короткий вступ;
// нижче три сірі картки з послугами (назва, перелік робіт і «Więcej» — на сторінку послуги). Без фото — у стилі решти головної.
// page — блок на власній сторінці (/czym-sie-zajmujemy): тоді заголовок h1.
export default function About({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  return (
    <section id="czym-sie-zajmujemy" className="ab" aria-labelledby="about-title">
      <div className="ab-inner">
        <div className="ab-head">
          <Title id="about-title" className="ab-title">
            Czym się zajmujemy
          </Title>
          <p className="ab-lead">
            Pomagamy w domu w Warszawie: składamy i montujemy meble, usuwamy drobne usterki i odświeżamy mieszkania. Jedna
            ekipa do wszystkich drobnych prac — bez szukania kilku fachowców.
          </p>
        </div>

        <ul className="ab-list">
          {HOME_SERVICES.map((s) => (
            <li key={s.slug} className="ab-item">
              <h3 className="ab-name">{s.name}</h3>
              <ul className="ab-points">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link href={`/${s.slug}`} className="ab-more">
                Więcej
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
                  <path d="M4 12h15M13 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

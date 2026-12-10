import Link from "next/link";
import { HOME_SERVICES } from "../lib/services";
import Logo from "./Logo";
import SocialIcons from "./SocialIcons";

const PHONE = "+48 793 651 242";
const PHONE_HREF = "tel:+48793651242";

// Кожен пункт — окрема сторінка.
const pages = [
  { label: "Czym się zajmujemy", href: "/czym-sie-zajmujemy" },
  { label: "Gdzie pracujemy", href: "/gdzie-pracujemy" },
  { label: "Zostaw numer", href: "/zostaw-numer" },
  { label: "Blog", href: "/blog" },
];

// Чорний футер: зверху лого й великий телефон, нижче три колонки
// (послуги, сторінки, соцмережі), внизу копірайт і «W górę».
export default function Footer() {
  return (
    <footer id="kontakt" className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <Link href="/" className="footer-home" aria-label="Czas na Majstra — strona główna">
            <Logo />
          </Link>
          <div className="footer-call">
            <span className="footer-label">Zadzwoń</span>
            <a href={PHONE_HREF} className="footer-phone">
              {PHONE}
            </a>
          </div>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <h2 className="footer-label">Usługi</h2>
            <ul className="footer-list">
              {HOME_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="footer-link">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer-col" aria-label="Menu w stopce">
            <h2 className="footer-label">Strona</h2>
            <ul className="footer-list">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="footer-link">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2 className="footer-label">Napisz do nas</h2>
            <SocialIcons />
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} czasnamajstra.com. Wszelkie prawa zastrzeżone.</span>
          <a href="#main" className="footer-up">
            W górę
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
              <path d="M12 20V5M5 11l7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

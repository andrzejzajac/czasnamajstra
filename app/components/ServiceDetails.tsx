import Link from "next/link";
import { HOME_SERVICES, type Service } from "../lib/services";

// Сторінка послуги: звичайний заголовок (h1) і опис абзацами,
// нижче — посилання на дві інші послуги чорними плитками.
export default function ServiceDetails({ service }: { service: Service }) {
  const others = HOME_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <section className="ab sv" aria-labelledby="service-title">
      <div className="ab-inner">
        <h1 id="service-title" className="ab-title sv-title">
          {service.name}
        </h1>
        <div className="sv-text">
          {service.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="sv-other">
          <h2 className="sv-other-title">Inne usługi</h2>
          <ul className="sv-other-list">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="sv-other-link">
                  <span>{s.name}</span>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
                    <path d="M4 12h15M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

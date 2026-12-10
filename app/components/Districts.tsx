import { DISTRICTS } from "../lib/seo";

// Мапа Google з Варшавою — звичайне вбудовування без API-ключа.
const MAP_SRC = "https://www.google.com/maps?q=Warszawa&z=11&hl=pl&output=embed";

// Блок «Gdzie pracujemy»: зліва заголовок, короткий текст і райони сірими плитками,
// справа — мапа Google з Варшавою. Список районів — у app/lib/seo.ts (той самий, що й для Google).
// page — блок на власній сторінці (/gdzie-pracujemy): тоді заголовок h1.
export default function Districts({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  return (
    <section id="dzielnice" className={page ? "ds ds-page" : "ds"} aria-labelledby="districts-title">
      <div className="ds-inner">
        <div className="ds-info">
          <Title id="districts-title" className="ds-title">
            Gdzie pracujemy
          </Title>
          <p className="ds-lead">Dojeżdżamy do klientów w tych dzielnicach Warszawy:</p>
          <ul className="ds-list">
            {DISTRICTS.map((d) => (
              <li key={d} className="ds-item">
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div className="ds-map">
          <iframe
            src={MAP_SRC}
            title="Mapa Warszawy"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

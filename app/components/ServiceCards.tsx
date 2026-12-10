"use client";

import { HOME_SERVICES } from "../lib/services";

export const PICK_HOME_SERVICE_EVENT = "pick-home-service";

// Три послуги на головній — без фото: рядки між лініями (як у FAQ),
// номер, назва, опис і червона кнопка «Zamów». Кнопка веде вгору до форми
// й одразу вибирає там цю послугу. Дані — у app/lib/services.ts.
export default function ServiceCards() {
  const pick = (name: string) => {
    window.dispatchEvent(new CustomEvent(PICK_HOME_SERVICE_EVENT, { detail: name }));
  };

  return (
    <section id="uslugi-glowna" className="sc" aria-labelledby="home-services-title">
      <div className="sc-inner">
        <h2 id="home-services-title" className="sc-title">
          Usługi
        </h2>
        <ul className="sc-list">
          {HOME_SERVICES.map((s, i) => (
            <li key={s.name} className="sc-row">
              <span className="sc-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="sc-body">
                <h3 className="sc-name">{s.name}</h3>
                <p className="sc-text">{s.text}</p>
              </div>
              <a href="#zamow" className="button sc-button" onClick={() => pick(s.name)}>
                <span>Zamów</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { HOME_SERVICES } from "../lib/services";

export const PICK_HOME_SERVICE_EVENT = "pick-home-service";

// Три послуги на головній — фото-картки впритул на всю ширину,
// на фото знизу по центру: назва, короткий опис і кнопка до заявки.
// Дані — у app/lib/services.ts.
export default function ServiceCards() {
  // кнопка картки підставляє послугу в заявку нижче
  const pick = (name: string) => {
    window.dispatchEvent(new CustomEvent(PICK_HOME_SERVICE_EVENT, { detail: name }));
  };

  return (
    <section id="uslugi-glowna" className="packages" aria-labelledby="home-services-title">
      <div className="grid-head">
        <h2 id="home-services-title" className="home-title">
          Czym się zajmujemy
        </h2>
      </div>
      <ul className="packages-list packages-list-three">
        {HOME_SERVICES.map((s) => (
          <li key={s.name} className="package">
            <Image
              src={s.photo}
              alt={s.alt}
              fill
              unoptimized
              loading="lazy"
              sizes="(max-width: 900px) 100vw, 33vw"
              className="package-photo"
            />
            <div className="package-body">
              <h3 className="package-name">{s.name}</h3>
              <p className="package-text">{s.text}</p>
              <a href="#wycena" className="button package-button" onClick={() => pick(s.name)}>
                <span>Zapytaj</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

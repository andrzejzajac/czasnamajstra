"use client";

import { useEffect, useRef, useState } from "react";
import { isContact } from "../lib/contact";
import { PHONE } from "../lib/seo";
import { HOME_SERVICES } from "../lib/services";
import { PICK_HOME_SERVICE_EVENT } from "./ServiceCards";

const PHONE_HREF = `tel:${PHONE.replace(/\s/g, "")}`;

// Що клієнт отримує — коротко, без фото. Тексти — з того, що вже є на сайті (Wycena, Opłata, FAQ).
const BENEFITS = [
  "Cena ustalona przed rozpoczęciem prac",
  "Za dojazd zazwyczaj nie pobieramy opłat",
  "Gotówka, przelew lub BLIK",
];

// Перший екран, налаштований на заявку: зліва пропозиція й переваги,
// справа одразу форма — вибір послуги в один клік, ім'я, телефон і велика кнопка.
// Відправка — на /api/order (як і форма внизу сторінки).
export default function HeroLead() {
  const [service, setService] = useState(HOME_SERVICES[0].name);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const ready = name.trim().length > 0 && isContact(contact.trim());

  // «Zapytaj» у списку послуг вибирає послугу тут і ставить курсор в ім'я
  useEffect(() => {
    const onPick = (e: Event) => {
      setService((e as CustomEvent<string>).detail);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 400);
    };
    window.addEventListener(PICK_HOME_SERVICE_EVENT, onPick);
    return () => window.removeEventListener(PICK_HOME_SERVICE_EVENT, onPick);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    setSending(true);
    setError("");
    try {
      const body = new FormData();
      body.append("problem", `Usługa: ${service}`);
      body.append("name", name.trim());
      body.append("phone", contact.trim());
      const res = await fetch("/api/order", { method: "POST", body });
      if (!res.ok) throw new Error(String(res.status));
      setSent(true);
    } catch {
      setError(`Nie udało się wysłać. Zadzwoń do nas: ${PHONE}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="hl" aria-labelledby="intro-title">
      <div className="hl-inner">
        <div className="hl-offer">
          <p className="hl-label">Warszawa</p>
          <h1 id="intro-title" className="hl-title">
            Majster do domu
          </h1>
          <p className="hl-sub">Montaż mebli, drobne naprawy i remonty kosmetyczne. Zostaw numer — oddzwonimy i podamy cenę.</p>
          <ul className="hl-benefits">
            {BENEFITS.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <a href={PHONE_HREF} className="hl-phone">
            <span className="hl-phone-label">Zadzwoń</span>
            {PHONE}
          </a>
        </div>

        <div id="zamow" className="hl-card">
          {sent ? (
            <p className="hl-done" role="status">
              <strong>Dziękujemy!</strong>
              Wkrótce oddzwonimy.
            </p>
          ) : (
            <form className="hl-form" onSubmit={submit}>
              <fieldset className="hl-services">
                <legend className="hl-legend">Czego potrzebujesz?</legend>
                {HOME_SERVICES.map((s) => (
                  <label key={s.name} className="hl-chip">
                    <input
                      type="radio"
                      name="service"
                      value={s.name}
                      checked={service === s.name}
                      onChange={() => setService(s.name)}
                    />
                    <span>{s.name}</span>
                  </label>
                ))}
              </fieldset>
              <label className="hl-field">
                <span className="visually-hidden">Imię</span>
                <input
                  ref={nameRef}
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Imię"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="hl-field">
                <span className="visually-hidden">Telefon</span>
                <input
                  type="tel"
                  name="contact"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="Telefon"
                  required
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    e.target.setCustomValidity(isContact(e.target.value.trim()) ? "" : "Wpisz poprawny numer telefonu");
                  }}
                />
              </label>
              <button type="submit" className="button hl-submit" disabled={sending}>
                <span>{sending ? "Wysyłanie…" : "Zamów majstra"}</span>
              </button>
              <p className="hl-note">Oddzwonimy, dopytamy o szczegóły i podamy cenę. Bez zobowiązań.</p>
              {error && (
                <p className="hl-error" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

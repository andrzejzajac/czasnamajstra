"use client";

import { useState } from "react";

// Сірий блок перед футером: великий заголовок «Zostaw swój numer» в один рядок,
// під ним одне поле для телефону й червона кнопка «Wyślij».
// Відправляється будь-який непорожній текст із поля (без перевірки номера) —
// /api/order пересилає його в Telegram-бот.
// Кнопки «Zamów» на слайдері ведуть сюди (#wycena).
// service — назва послуги, якщо блок стоїть на сторінці послуги (додається до заявки в Telegram).
// page — блок на власній сторінці (/zostaw-numer): тоді заголовок h1.
export default function Estimate({ service, page = false }: { service?: string; page?: boolean }) {
  const Title = page ? "h1" : "h2";
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  // не вдалося відправити — поле червоніє, доки номер не почнуть змінювати
  const [failed, setFailed] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // порожнє поле — без підказки браузера, просто червоніє
    if (!phone.trim()) {
      setFailed(true);
      return;
    }
    setSending(true);
    setFailed(false);
    try {
      const body = new FormData();
      body.append("problem", service ? `${service} — prośba o oddzwonienie` : "Wycena od razu — prośba o oddzwonienie");
      body.append("phone", phone.trim());
      const res = await fetch("/api/order", { method: "POST", body });
      if (!res.ok) throw new Error(String(res.status));
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="wycena" className={page ? "es es-page" : "es"} aria-labelledby="estimate-title">
      <div className="es-inner">
        <Title id="estimate-title" className="es-title">
          Zostaw swój numer
        </Title>

        {sent ? (
          // відправлено — на місці поля й кнопки суцільна червона плашка «Wysłane» по центру
          <p className="es-sent" role="status">
            Wysłane
          </p>
        ) : (
          <form className="es-form" onSubmit={submit} noValidate>
            <label htmlFor="estimate-phone" className="visually-hidden">
              Numer telefonu
            </label>
            <div className="es-row">
              <input
                id="estimate-phone"
                type="text"
                name="phone"
                autoComplete="tel"
                placeholder="np. 512 345 678"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setFailed(false);
                }}
                aria-invalid={failed || undefined}
                className={failed ? "es-input es-input-failed" : "es-input"}
              />
              <button type="submit" className="button es-submit" disabled={sending}>
                <span>{sending ? "Wysyłanie…" : "Wyślij"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

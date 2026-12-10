"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HOME_SERVICES } from "../lib/services";

// Скільки мілісекунд показується кожен слайд.
const INTERVAL = 5000;

// Слайди — з даних послуг (app/lib/services.ts); опис на слайді — short, до 30 символів.
const slides = HOME_SERVICES.map((s) => ({ title: s.name, text: s.short, photo: s.photo, alt: s.alt }));

// Перший екран — слайдер на всю ширину. Слайди лежать один на одному
// й по колу плавно змінюються через затухання (без прокрутки).
// Зліва на білій частині фото — назва послуги, короткий опис і червона кнопка.
export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      // у фоновій вкладці не перемикаємо
      if (document.hidden) return;
      setCurrent((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hs" aria-roledescription="carousel" aria-label="Nasze usługi">
      {slides.map((s, i) => {
        const active = i === current;
        const Heading = i === 0 ? "h1" : "h2";
        return (
          <div
            key={s.title}
            className={active ? "hs-slide hs-slide-on" : "hs-slide"}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} z ${slides.length}`}
            aria-hidden={active ? undefined : true}
            inert={active ? undefined : true}
          >
            <Image
              src={s.photo}
              alt={s.alt}
              fill
              unoptimized
              preload={i === 0}
              loading={i === 0 ? undefined : "eager"}
              sizes="100vw"
              className="hs-photo"
            />
            <div className="hs-body">
              <Heading className="hs-title">{s.title}</Heading>
              <p className="hs-text">{s.text}</p>
              <a href="#wycena" className="button hs-button">
                <span>Zamów</span>
              </a>
            </div>
          </div>
        );
      })}
      <div className="hs-dots" aria-hidden="true">
        {slides.map((s, i) => (
          <span key={s.title} className={i === current ? "hs-dot hs-dot-on" : "hs-dot"} />
        ))}
      </div>
    </section>
  );
}

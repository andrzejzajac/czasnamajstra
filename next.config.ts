import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Дозволяє відкривати dev-сервер з телефона в домашній мережі (http://192.168.x.x:3000).
  // Без цього Next блокує свої скрипти для «чужої» адреси — сторінка видно, але кнопки не працюють.
  allowedDevOrigins: ["192.168.*.*"],
  // не показувати в заголовках відповіді, на чому зроблено сайт
  poweredByHeader: false,
  // старі адреси сторінки послуг (її видалено) ведуть на головну
  async redirects() {
    return [
      { source: "/naprawy", destination: "/", permanent: true },
      { source: "/uslugi", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;

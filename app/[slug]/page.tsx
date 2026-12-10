import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Districts from "../components/Districts";
import Estimate from "../components/Estimate";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ServiceDetails from "../components/ServiceDetails";
import { jsonLdHtml, serviceJsonLd } from "../lib/seo";
import { HOME_SERVICES, serviceBySlug } from "../lib/services";

// Окрема сторінка для кожної послуги: /montaz-mebli, /zlota-raczka, /remont-kosmetyczny.
// Інші адреси цього рівня — 404 (сторінки створюються лише для послуг зі списку).
export const dynamicParams = false;

export function generateStaticParams() {
  return HOME_SERVICES.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceBySlug((await params).slug);
  if (!service) return {};
  const title = `${service.name} w Warszawie`;
  return {
    title,
    description: service.seo,
    alternates: { canonical: `/${service.slug}` },
    openGraph: { url: `/${service.slug}`, title: `${title} — Czas na Majstra`, description: service.seo },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = serviceBySlug((await params).slug);
  if (!service) notFound();

  return (
    <>
      {/* послуга для Google (schema.org) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(serviceJsonLd(service))} />
      <Header />
      <main id="main">
        <ServiceDetails service={service} />
        <Districts />
        <Estimate service={service.name} />
      </main>
      <Footer />
    </>
  );
}

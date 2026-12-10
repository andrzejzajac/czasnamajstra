import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Estimate from "../../components/Estimate";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { ARTICLES, articleBySlug, articlePhoto } from "../../lib/blog";
import { BUSINESS_ID, SITE_URL, jsonLdHtml } from "../../lib/seo";
import { serviceBySlug } from "../../lib/services";

// Сторінка статті /blog/<slug>: заголовок, вступ, розділи, внизу — посилання на послугу й форма для номера.
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = articleBySlug((await params).slug);
  if (!article) return {};
  const url = `/blog/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: article.title, description: article.excerpt },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = articleBySlug((await params).slug);
  if (!article) notFound();
  const service = serviceBySlug(article.service);
  const photo = articlePhoto(article);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    inLanguage: "pl-PL",
    url: `${SITE_URL}/blog/${article.slug}`,
    author: { "@id": BUSINESS_ID },
    publisher: { "@id": BUSINESS_ID },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <Header />
      <main id="main">
        <article className="ar">
          <div className="ar-inner">
            <Link href="/blog" className="ar-back">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
                <path d="M20 12H5M11 5l-7 7 7 7" />
              </svg>
              Blog
            </Link>
            <h1 className="ab-title ar-title">{article.title}</h1>
            <p className="ar-lead">{article.excerpt}</p>
            <div className="ar-photo">
              <Image src={photo.src} alt={photo.alt} fill unoptimized preload sizes="(max-width: 900px) 100vw, 760px" />
            </div>
            {article.sections.map((s) => (
              <section key={s.heading} className="ar-section">
                <h2 className="ar-heading">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
            {service && (
              <Link href={`/${service.slug}`} className="sv-other-link ar-service">
                <span>{service.name}</span>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
                  <path d="M4 12h15M13 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </article>
        <Estimate service={service?.name} />
      </main>
      <Footer />
    </>
  );
}

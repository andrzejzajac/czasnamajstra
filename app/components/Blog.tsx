import Image from "next/image";
import Link from "next/link";
import { ARTICLES, articlePhoto } from "../lib/blog";

// Блок «Blog»: заголовок і посилання на всі статті, нижче — сірі картки статей
// (фото, назва, короткий опис і «Czytaj»).
//   page  — блок на власній сторінці /blog: заголовок h1, усі статті, без посилання «Wszystkie»
//   limit — скільки статей показати (на головній — три найновіші)
export default function Blog({ page = false, limit = 3 }: { page?: boolean; limit?: number }) {
  const Title = page ? "h1" : "h2";
  const articles = page ? ARTICLES : ARTICLES.slice(0, limit);

  return (
    <section id="blog" className={page ? "bl bl-page" : "bl"} aria-labelledby="blog-title">
      <div className="bl-inner">
        <div className="bl-head">
          <Title id="blog-title" className="ab-title">
            Blog
          </Title>
          {!page && (
            <Link href="/blog" className="ab-more">
              Wszystkie artykuły
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
                <path d="M4 12h15M13 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>

        <ul className="bl-list">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`} className="bl-card">
                <span className="bl-photo">
                  <Image src={articlePhoto(a).src} alt={articlePhoto(a).alt} fill unoptimized sizes="(max-width: 900px) 100vw, 360px" />
                </span>
                <h3 className="bl-title">{a.title}</h3>
                <p className="bl-text">{a.excerpt}</p>
                <span className="bl-read">
                  Czytaj
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
                    <path d="M4 12h15M13 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

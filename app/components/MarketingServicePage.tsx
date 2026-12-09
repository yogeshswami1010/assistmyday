import Link from "next/link";
import InnerPages from "./InnerPages";
import styles from "./MarketingServicePage.module.css";

export type MarketingServiceContent = {
  path: string; heading: string; intro: string;
  sections: { title: string; copy: string }[];
  portfolio: string;
  questions: { question: string; answer: string }[];
  cta: { title: string; copy: string; label: string; href: string };
};

export default function MarketingServicePage({ content }: { content: MarketingServiceContent }) {
  return <InnerPages active="SERVICES" page={{ path: content.path, name: content.heading, parent: { path: "/services", name: "Services" } }}>
    <section className={`inner-hero ${styles.hero}`}>
      <div><p className="inner-kicker">ASSIST MY DAY / SERVICES</p><h1>{content.heading}</h1></div>
      <p className="inner-hero-copy">{content.intro}</p>
      <div className="enquiry-actions"><Link href={content.cta.href}>{content.cta.label}</Link><a href="tel:+19053748878">Call (905) 374-8878</a></div>
    </section>
    <section className={styles.services} aria-label="What we do">
      {content.sections.map(({ title, copy }, index) => <article key={title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2><p>{copy}</p>{title === "The page after the ad matters" && <Link href="/services/websites-ecommerce">Explore web design services ↗</Link>}</div></article>)}
    </section>
    <section className={styles.work}><h2>See our work</h2><p>{content.portfolio}</p><Link className="inner-cta" href="/portfolio">Explore our portfolio ↗</Link></section>
    <section className={styles.faq}><h2>Common questions</h2>{content.questions.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
    <section className={styles.contact}><h2>{content.cta.title}</h2><p>{content.cta.copy}</p><Link className="inner-cta" href={content.cta.href}>{content.cta.label} ↗</Link><p><Link href={content.path.endsWith("seo") ? "/services/google-meta-ads" : "/services/seo"}>{content.path.endsWith("seo") ? "Explore Google Ads and Meta Ads" : "Explore SEO services"} ↗</Link></p></section>
  </InnerPages>;
}

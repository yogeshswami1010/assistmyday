import type { Metadata } from "next";
import Link from "next/link";
import InnerPages from "../../components/InnerPages";

export const metadata: Metadata = {
  title: "SEO Services in St. Catharines & Niagara | Assist My Day",
  description: "SEO services in St. Catharines & Niagara that get you found on Google. Local SEO, content & Google Business help. Call (905) 374-8878 for a free SEO audit.",
  alternates: { canonical: "https://assistmyday.com/services/seo" },
};

export default function SeoPage() {
  return (
    <InnerPages active="SERVICES" page={{ path: "/services/seo", name: "SEO Services in St. Catharines & Niagara", parent: { path: "/services", name: "Services" } }}>
      <section className="inner-hero">
        <div>
          <p className="inner-kicker">LOCAL SEARCH / SEO</p>
          <h1>SEO Services in <em>St. Catharines &amp; Niagara</em></h1>
        </div>
        <p className="inner-hero-copy">
          Help customers find your business when they search for the services you offer.
          We connect local SEO, useful content, and clear measurement around your business goals.
        </p>
      </section>
      <section className="inner-section">
        <div className="inner-section-head">
          <h2>Build your local search presence.</h2>
          <p>From your website to your Google Business Profile, give customers clear, consistent information about your business.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-details">
            <h3>Local SEO &amp; Google Business Profile</h3>
            <p>Review your business details, service areas, and local pages so customers in St. Catharines and across Niagara can find relevant information.</p>
            <h3>Technical SEO &amp; content</h3>
            <p>Identify crawling, indexing, and website performance issues. Plan useful service content around the questions your customers ask.</p>
            <h3>Tracking &amp; reporting</h3>
            <p>Connect search visibility with website enquiries using Search Console, analytics, and conversion tracking.</p>
          </div>
          <div className="contact-details">
            <h2>Start with a free SEO audit.</h2>
            <p>Share your website and the areas you serve. We’ll review your search presence and discuss practical next steps.</p>
            <p><a href="tel:+19053748878">Call (905) 374-8878</a></p>
            <Link className="inner-cta" href="/contact">REQUEST YOUR SEO AUDIT ↗</Link>
            <p><Link href="/services/performance-marketing">Explore SEO &amp; performance marketing ↗</Link></p>
          </div>
        </div>
      </section>
    </InnerPages>
  );
}

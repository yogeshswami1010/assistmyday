import Link from "next/link";
import InnerPages from "./InnerPages";
import styles from "./MarketingServicePage.module.css";
import shared from "./CustomSoftwareExperience.module.css";
import hero from "./WebsiteProjects.module.css";
import ContactForm from "../contact/ContactForm";

export type MarketingServiceContent = {
  path: string; heading: string; intro: string;
  sections: { title: string; copy: string }[];
  portfolio: string;
  questions: { question: string; answer: string }[];
  cta: { title: string; copy: string; label: string; href: string };
};

export default function MarketingServicePage({ content }: { content: MarketingServiceContent }) {
  const seo = content.path.endsWith("seo");
  const topics = seo ? ["LOCAL SEO", "TECHNICAL SEO", "CONTENT", "SEARCH CONSOLE"] : ["GOOGLE ADS", "META ADS", "LANDING PAGES", "TRACKING"];
  return <InnerPages active="SERVICES" page={{ path: content.path, name: content.heading, parent: { path: "/services", name: "Services" } }}>
    <div className={shared.experience}>
    <section className={`${shared.hero} ${hero.hero} ${styles.hero}`}>
      <div className={shared.grid} aria-hidden="true"/>
      <div className={`${shared.heroTop} ${hero.heroTop}`}><p>ASSISTMYDAY / SERVICES / {seo ? "SEO" : "PAID MEDIA"}</p><span>{seo ? "ORGANIC SEARCH" : "GOOGLE & META ADS"}</span></div>
      <div className={`${shared.heroContent} ${hero.heroContent} ${styles.copy}`}><div><small>{seo ? "GET FOUND BY THE RIGHT PEOPLE" : "CONNECT CLICKS TO ENQUIRIES"}</small><h1>{seo ? "SEO Agency" : "Google Ads and Meta Ads Agency"}{" "}<br/><em>{seo ? "in St. Catharines and Niagara" : "in St. Catharines"}</em></h1><div className={hero.actions}><Link href={content.cta.href}>{content.cta.label} ↗</Link><a href="tel:+19053748878">Call (905) 374-8878</a></div></div></div>
      <div className={`${shared.marketingVisual} ${hero.visual}`} aria-hidden="true"><div className={shared.marketingTop}><span>{seo ? "SEARCH SIGNAL" : "CAMPAIGN SIGNAL"}</span><b>● {seo ? "SEO" : "PAID MEDIA"}</b></div><div className={shared.marketingChart}><div className={shared.marketingGrid}/><div className={shared.marketingBars}>{[28,42,36,54,49,67,62,76,71,88,82,100].map((height,index)=><i key={index} style={{height:`${height}%`,animationDelay:`${index*85}ms`}} />)}</div><div className={shared.marketingLine}/></div><div className={shared.marketingBottom}>{(seo ? ["SEARCH","CONTENT","ENQUIRIES"] : ["GOOGLE","META","ENQUIRIES"]).map(label=><span key={label}>{label}<b>↗</b></span>)}</div></div>
      <a className={`${shared.scrollCue} ${hero.scrollCue}`} href="#service-overview"><span>↓</span> EXPLORE THE SERVICE</a>
    </section>
    <div className={shared.marquee} aria-hidden="true"><div>{[...topics,...topics].map((topic,index)=><span key={index}>{topic} <i>✦</i> </span>)}</div></div>
    <section id="service-overview" className={shared.intro}><p className={shared.eyebrow}>THE RIGHT FIT</p><div className={shared.introCopy}><h2>{seo ? "Make your business" : "Make every click"}<br/><em>{seo ? "easier to find." : "a better start."}</em></h2><p>{content.intro}</p></div></section>
    <section className={shared.capabilitySection} aria-label="What we do">
      <header className={shared.sectionHeader}><p>{seo ? "SEO CAPABILITIES" : "PAID MEDIA CAPABILITIES"}</p><h2>{seo ? "Useful pages." : "The right message."}<br/><em>{seo ? "Clear next steps." : "A connected journey."}</em></h2></header>
      <div className={shared.capabilities}>{content.sections.map(({ title, copy }, index) => <article className={`${shared.capability} ${styles.capability}`} key={title}><div><span>{String(index + 1).padStart(2, "0")}</span><b aria-hidden="true">↗</b></div><div className={shared.capabilityGraphic} aria-hidden="true"><i/><i/><i/></div><h3>{title}</h3><p>{copy}</p>{title === "The page after the ad matters" && <Link href="/services/websites-ecommerce">Explore web design services ↗</Link>}</article>)}</div>
    </section>
    <section className={`${shared.stackSection} ${styles.work}`}><div className={shared.stackIntro}><p>SELECTED WORK</p><h2>Real businesses.<br/><em>Relevant work.</em></h2></div><div className={styles.workCopy}><p>{content.portfolio}</p><Link href="/portfolio">Explore our portfolio ↗</Link></div></section>
    <section className={styles.faq}><header className={shared.sectionHeader}><p>BEFORE WE START</p><h2>Common<br/><em>questions.</em></h2></header>{content.questions.map(({ question, answer },index) => <details key={question}><summary><span>{String(index+1).padStart(2,"0")}</span>{question}</summary><p>{answer}</p></details>)}</section>
    <section id="service-contact" className={shared.contactSection}><div className={shared.contactIntro}><p>{seo ? "START WITH AN SEO AUDIT" : "DISCUSS YOUR CAMPAIGNS"}</p><h2>{content.cta.title}</h2><span>{content.cta.copy}</span><div><Link href={content.cta.href}>{content.cta.label} ↗</Link><a href="tel:+19053748878">+1 (905) 374-8878</a><Link href={seo ? "/services/google-meta-ads" : "/services/seo"}>{seo ? "Explore Google Ads and Meta Ads" : "Explore SEO services"} ↗</Link></div></div><div className={shared.contactFormWrap}><ContactForm initialService={seo ? "Free Audit" : "Google Ads"}/></div></section>
    </div>
  </InnerPages>;
}

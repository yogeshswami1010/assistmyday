"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { ServiceItem } from "../../lib/content-types";
import styles from "./ServicesExperience.module.css";



const deliverySteps = [
  ["01", "Discover", "We clarify the challenge, audience, operational context, and success measures."],
  ["02", "Define", "We turn the opportunity into a practical roadmap, scope, and delivery plan."],
  ["03", "Build", "We design, develop, launch, and measure with one accountable senior team."],
  ["04", "Grow", "We optimize performance, expand capabilities, and improve results over time."],
] as const;

const technologyStack = [
  ["01", "AI & Automation", ["OpenAI API", "AI assistants", "n8n workflows", "RAG & intelligent search", "OCR & data extraction", "Workflow agents"]],
  ["02", "Front-end", ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS", "GSAP & Three.js"]],
  ["03", "Back-end", ["Node.js", "Python", "REST & GraphQL APIs", "Authentication", "Microservices", "Webhooks"]],
  ["04", "Data & Databases", ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Supabase", "Data warehousing"]],
  ["05", "Commerce", ["Shopify", "WooCommerce", "Stripe", "PayPal", "Catalog integrations", "Conversion optimization"]],
  ["06", "Cloud & DevOps", ["AWS", "Microsoft Azure", "Cloudflare", "Docker", "GitHub Actions", "CI/CD monitoring"]],
  ["07", "Growth Stack", ["Technical SEO", "Google Ads", "Meta Ads", "GA4 & Tag Manager", "CRM automation", "Email marketing"]],
  ["08", "CMS", ["WordPress", "Webflow", "Strapi", "Contentful", "Sanity", "Shopify CMS"]],
  ["09", "IT & Infrastructure", ["Microsoft 365", "Google Workspace", "DNS & domains", "Email migration", "Server administration", "Security & backups"]],
] as const;

const serviceVisuals = [
  "/services/service-software-ai.png",
  "/services/service-websites.png",
  "/services/service-marketing.png",
  "/services/service-creative.png",
] as const;

export default function ServicesExperience({ services }: { services: ServiceItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reveals = Array.from(root.querySelectorAll<HTMLElement>(`.${styles.reveal}`));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add(styles.visible)),
      { threshold: 0.14, rootMargin: "0px 0px -8%" },
    );
    reveals.forEach((element) => observer.observe(element));

    const panels = Array.from(root.querySelectorAll<HTMLElement>(`.${styles.servicePanel}`));
    const processSection = root.querySelector<HTMLElement>(`.${styles.process}`);
    const processSteps = Array.from(root.querySelectorAll<HTMLElement>(`.${styles.processStep}`));
    const onPointerMove = (event: PointerEvent) => {
      const panel = (event.target as HTMLElement).closest<HTMLElement>(`.${styles.servicePanel}`);
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      panel.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      panel.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    panels.forEach((panel) => panel.addEventListener("pointermove", onPointerMove));

    let raf = 0;
    let renderedProgress: number | undefined;
    let previousFrameTime = performance.now();
    const updateProgress = (frameTime: number) => {
      const elapsed = Math.min(40, Math.max(1, frameTime - previousFrameTime));
      previousFrameTime = frameTime;
      const rect = root.getBoundingClientRect();
      const total = Math.max(1, root.offsetHeight - window.innerHeight);
      const target = Math.min(1, Math.max(0, -rect.top / total));
      panels.forEach((panel) => {
        const panelRect = panel.getBoundingClientRect();
        const panelProgress = Math.min(1, Math.max(0, (window.innerHeight - panelRect.top) / (window.innerHeight + panelRect.height)));
        panel.style.setProperty("--panel-progress", panelProgress.toFixed(4));
      });
      if (processSection) {
        const processRect = processSection.getBoundingClientRect();
        const processTravel = Math.max(1, processRect.height - window.innerHeight);
        const processTarget = Math.min(1, Math.max(0, -processRect.top / processTravel));
        const activeCount = Math.min(processSteps.length, Math.floor(processTarget * processSteps.length) + 1);
        root.style.setProperty("--process-progress", (activeCount / processSteps.length).toFixed(4));
        processSteps.forEach((step, index) => {
          step.classList.toggle(styles.processActive, index < activeCount);
        });
      }      const smoothing = 1 - Math.exp(-elapsed / 110);
      const previous = renderedProgress ?? target;
      const next = previous + (target - previous) * smoothing;
      renderedProgress = Math.abs(target - next) < 0.0002 ? target : next;
      root.style.setProperty("--page-progress", renderedProgress.toFixed(4));
      raf = renderedProgress === target ? 0 : requestAnimationFrame(updateProgress);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      panels.forEach((panel) => panel.removeEventListener("pointermove", onPointerMove));
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.experience}>
      <section className={styles.hero} aria-labelledby="services-title">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroOrb} aria-hidden="true"><i /><i /><i /></div>
        <div className={styles.heroTop}>
          <p>ASSISTMYDAY / OUR SERVICES</p>
          <span>STRATEGY · DESIGN · TECHNOLOGY · GROWTH</span>
        </div>
        <div className={styles.heroContent}>
          <h1 id="services-title">Web Design, SEO, Software &amp; Marketing Services in <em>St. Catharines</em></h1>
          <p>Our St. Catharines team helps Niagara businesses connect web design, e-commerce, SEO, Google Ads, branding and custom software. Explore the services below to find support for your website, local visibility, campaigns or internal workflows. We will discuss your priorities, review what you already have and define a practical scope for your project.</p>
        </div>
        <div className={styles.heroCue}><span>↓</span> EXPLORE CAPABILITIES</div>
      </section>

      <section className={styles.services} aria-label="Service capabilities">
        <header className={`${styles.sectionHeader} ${styles.reveal}`}>

          <h2>Built together.<br /><em>Better together.</em></h2>
          <span>Engage us for one focused challenge or bring us the complete growth objective. We assemble the right senior team around the outcome.</span>
        </header>

        <div className={styles.serviceList}>
          {services.map((service, index) => (
            <article className={`${styles.servicePanel} ${styles.reveal}`} style={{ zIndex: index + 1 }} key={service.number}>
              <div className={styles.panelGlow} aria-hidden="true" />
              <div className={styles.chapterNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
              <div className={styles.panelVisual}>
                <Image src={serviceVisuals[index % serviceVisuals.length]} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
                <span>{service.number}</span>
              </div>
              <div className={styles.panelContent}>
                <div className={styles.panelTop}>
                  <span>{service.number}</span>
                </div>
                <div className={styles.panelBody}>
                  <div className={styles.panelHeading}>
                    <h3><Link href={["/services/custom-software-development", "/services/websites-ecommerce", "/services/performance-marketing", "/services/brand-content-social"][index] || "/services"}>{service.title}</Link></h3>
                    <div className={`${styles.motif} ${styles[service.motif]}`} aria-hidden="true"><i /><i /><i /><b /></div>
                  </div>
                  <p>{service.copy}</p>
                </div>
                <div className={styles.panelFooter}>
                  <div><p>OUR CORE CAPABILITIES</p><ul>{service.items.map((item) => <li key={item}>{index === 2 && item === "SEO" ? <Link href="/services/seo">{item}</Link> : index === 2 && item === "Paid media" ? <Link href="/services/google-meta-ads">{item}</Link> : item}</li>)}</ul></div>
                  <a href={["/services/custom-software-development", "/services/websites-ecommerce", "/services/performance-marketing", "/services/brand-content-social"][index] || "/contact"} aria-label={`Explore ${service.title}`}>EXPLORE SERVICE <span>↗</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.stack} aria-labelledby="stack-title">
        <header className={`${styles.stackHeader} ${styles.reveal}`}><h2 id="stack-title">✦ Technology Stack</h2><span>We choose proven technologies around the product, team, and growth objective—not trends for their own sake.</span></header>
        <div className={styles.stackGrid}>{technologyStack.map(([number, title, items], index) => <article className={styles.reveal} style={{ transitionDelay: `${(index % 3) * 70}ms` }} key={number}><small>{number}</small><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
      </section>

      <section className={styles.process} aria-labelledby="process-title">
        <div className={styles.processSticky}>
          <div className={`${styles.processHeading} ${styles.reveal}`}>
            <p>HOW WE WORK</p>
            <h2 id="process-title">From first question<br />to <em>lasting impact.</em></h2>
          </div>
          <div className={styles.timeline}>
            <div className={styles.timelineLine} aria-hidden="true"><i /></div>
            {deliverySteps.map(([number, title, copy], index) => (
              <article className={`${styles.processStep} ${styles.reveal}`} style={{ transitionDelay: `${index * 90}ms` }} key={number}>
                <span>{number}</span><b aria-hidden="true" />
                <h3>{title}</h3><p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <p>YOUR NEXT MOVE</p>
        <h2>Bring us the challenge.<br /><em>We’ll build the advantage.</em></h2>
        <a href="/contact">TALK TO OUR TEAM <span>↗</span></a>
      </section>
    </div>
  );
}

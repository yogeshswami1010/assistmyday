import type { Metadata } from "next";
import InnerPages from "../components/InnerPages";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Web Design & SEO St. Catharines | Assist My Day",
  description: "Contact Assist My Day in St. Catharines for web design & SEO. 73 Ontario St, Unit 103A. Call (905) 374-8878 — we reply in 1 business day.",
};

export default function ContactPage() {
  return (
    <InnerPages active="CONTACT">
      <section className="inner-hero">
        <div><p className="inner-kicker">START A CONVERSATION</p><h1>Contact a Web Design &amp; SEO Agency in <em>St. Catharines</em></h1></div>
        <p className="inner-hero-copy">Tell us what you are trying to improve, launch, automate, or grow. We will help turn it into a focused digital plan.</p>
      </section>
      <section className="inner-section">
        <div className="contact-layout">
          <div className="contact-details">
            <h2>Let&apos;s talk about what comes next.</h2>
            <p><strong>Email</strong><br /><a href="mailto:info@assistmyday.com">info@assistmyday.com</a></p>
            <p><strong>Call</strong><br /><a href="tel:+19053748878">+1 (905) 374-8878</a></p>
            <p><strong>Visit</strong><br />73 Ontario Street, Unit 103 A<br />St. Catharines, ON L2R 5J5</p>
          </div>
          <ContactForm redirectOnSuccess />
        </div>
      </section>
    </InnerPages>
  );
}

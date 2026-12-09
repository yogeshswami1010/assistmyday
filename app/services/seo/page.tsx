import type { Metadata } from "next";
import MarketingServicePage from "../../components/MarketingServicePage";

export const metadata: Metadata = {
  "title": "SEO Agency in St. Catharines | Assist My Day",
  "description": "SEO services for St. Catharines and Niagara businesses. Improve service pages, resolve indexing issues and track the searches that lead to enquiries.",
  "alternates": {
    "canonical": "https://assistmyday.com/services/seo"
  }
};

const content = {
  "path": "/services/seo",
  "heading": "SEO Agency in St. Catharines and Niagara",
  "intro": "If someone searches for a service you offer, can they find a page that clearly explains it? Assist My Day helps businesses in St. Catharines and Niagara improve their visibility in Google Search. We start with the services that matter to your business and the pages people would need to see before contacting you.",
  "sections": [
    {
      "title": "Match the search to the right page",
      "copy": "A broad services page cannot explain every offering equally well. We review what potential customers search for, which page currently appears for those queries and whether that page answers the question. If two services have different needs, we give each a clear place on the site. We focus on useful pages rather than repeating a keyword across many near-identical pages."
    },
    {
      "title": "Improve the content people actually read",
      "copy": "We work on the page title, main heading, service description and the details a visitor needs to make a decision: what is included, who the service is for, where it is available and how to get in touch. Real examples of work can help people understand the service. We use information you can verify, without inventing results or writing generic copy around a keyword."
    },
    {
      "title": "Fix what holds those pages back",
      "copy": "We check whether important pages are accessible and indexable, whether redirects and canonical URLs point to the correct page, and whether visitors can use the site comfortably on mobile. Technical fixes are prioritized by their effect on the service pages you want to grow."
    },
    {
      "title": "Make the local context clear",
      "copy": "People looking for a local provider want to know whether you serve their area. We use your real service locations, contact information and relevant work examples where they help the visitor. We do not need a duplicate page for every nearby city to explain that you work across St. Catharines and Niagara."
    },
    {
      "title": "Help visitors find the next relevant page",
      "copy": "Internal links connect your service pages, related work and contact page. We add links where they make sense in the copy, using words that tell a visitor what they will find. This also makes the structure of the site easier for search engines to understand."
    },
    {
      "title": "Check what is changing",
      "copy": "We use Search Console to review impressions, clicks and the queries associated with important pages. Where website tracking is available, we also look at calls and form enquiries. We explain what improved, what did not move and which page should get attention next. SEO takes ongoing work; a page going live is the start of measurement, not the end of the job."
    }
  ],
  "portfolio": "Our portfolio lists SEO work for Signarama Brampton, Consortium Staffing and AMD Studios.",
  "questions": [
    {
      "question": "Do we need to publish blog posts first?",
      "answer": "Not necessarily. We review your core service pages and any indexing issues first. We recommend additional content when there is a useful question to answer and a clear reason for that content to exist."
    },
    {
      "question": "Can you work with our current website?",
      "answer": "Yes. We begin by checking what is already there. Some pages may need clearer copy or better links; others may need a technical fix or a dedicated service page."
    },
    {
      "question": "How soon will rankings improve?",
      "answer": "There is no fixed date. It depends on the search, competing sites and the starting condition of your website. We establish a baseline and report what changes after the work is published."
    }
  ],
  "cta": {
    "title": "Start with a free SEO audit",
    "copy": "Share your website and the services you want more people to find. We will look at your current pages and discuss what needs to change first.",
    "label": "Request Your SEO Audit",
    "href": "/contact?service=Free%20Audit"
  }
};

export default function Page() { return <MarketingServicePage content={content} />; }

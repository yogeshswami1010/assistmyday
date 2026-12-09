import type { Metadata } from "next";
import MarketingServicePage from "../../components/MarketingServicePage";

export const metadata: Metadata = {
  "title": "Google Ads & Meta Ads Agency in St. Catharines | Assist My Day",
  "description": "Google Ads and Meta Ads management for St. Catharines and Niagara businesses. Reach the right audience, track enquiries and improve your campaigns.",
  "alternates": {
    "canonical": "https://assistmyday.com/services/google-meta-ads"
  }
};

const content = {
  "path": "/services/google-meta-ads",
  "heading": "Google Ads and Meta Ads Agency in St. Catharines",
  "intro": "You can buy clicks on Google, Facebook and Instagram. The harder part is turning those clicks into enquiries from people who actually need your service. Assist My Day helps St. Catharines and Niagara businesses plan the offer, manage the campaigns, improve the page people land on and check what happens after they get in touch.",
  "sections": [
    {
      "title": "Google Ads management",
      "copy": "Google Search ads reach people who are actively looking for a service. We group campaigns around what you sell and where you serve, write ads that match the search, and send visitors to a page that answers the same need. Once the ads run, we review the actual search terms, exclude irrelevant traffic and adjust bids and budgets based on the enquiries the campaigns produce."
    },
    {
      "title": "Meta Ads management",
      "copy": "People scrolling Facebook or Instagram may not be searching for your service yet. We use the creative and message to explain why the offer is relevant, then test what gets a response. That may mean a website enquiry or an in-app lead form. We review the quality of the responses as well as the cost per lead, because more form fills are not useful if they are the wrong enquiries."
    },
    {
      "title": "The page after the ad matters",
      "copy": "An ad can be well targeted and still lose a potential customer if the landing page is slow, unclear or difficult to use on a phone. We check whether the page explains the service, answers the most obvious questions and makes it easy to call or send an enquiry. If a new page is needed, our website team can help build it."
    },
    {
      "title": "Know which campaigns bring enquiries",
      "copy": "Before making decisions from the numbers, we check that calls and forms are being recorded properly. We then review spend, enquiry volume and any feedback you can share about lead quality. If an ad brings clicks but few useful conversations, we look at the search terms, audience, offer and landing page before increasing spend."
    },
    {
      "title": "How we start",
      "copy": "We begin with your services, target locations, budget and existing website or ad accounts. From there, we recommend whether Google Ads, Meta Ads or both make sense for the first test. You will know which campaigns are running, what counts as an enquiry and what we plan to review next. The budget and scope are agreed before launch."
    }
  ],
  "portfolio": "Our portfolio includes website and lead generation work for Signarama Brampton and AMD Studios.",
  "questions": [
    {
      "question": "Do we have to run ads on both platforms?",
      "answer": "No. Google Ads and Meta Ads reach people at different points. We can start with one channel if that is a better fit for your offer and budget."
    },
    {
      "question": "Can you take over an existing account?",
      "answer": "Yes. We first review the campaign setup, search terms or audiences, landing pages and conversion tracking. We keep what is useful and explain any changes we recommend."
    },
    {
      "question": "How will we know whether the ads are working?",
      "answer": "We agree on the enquiries that matter to your business, such as calls or form submissions. Where the data is available, we review those alongside spend and your feedback on whether the leads were relevant."
    }
  ],
  "cta": {
    "title": "Let’s talk about your ads",
    "copy": "Tell us what you offer, where you want to find customers and whether you are already advertising. We will suggest a practical place to start.",
    "label": "Discuss Your Ads",
    "href": "/contact?service=Google%20Ads"
  }
};

export default function Page() { return <MarketingServicePage content={content} />; }

const origin = "https://assistmyday.com";

function JsonLd({ value }: { value: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />;
}

export function SiteStructuredData() {
  return <JsonLd value={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": origin + "/#organization",
        name: "Assist My Day", url: origin + "/",
        logo: origin + "/assistmyday-logo-white.png",
        telephone: "+1-905-374-8878", email: "info@assistmyday.com",
        address: {
          "@type": "PostalAddress", streetAddress: "73 Ontario Street, Unit 103 A",
          addressLocality: "St. Catharines", addressRegion: "ON", postalCode: "L2R 5J5", addressCountry: "CA",
        },
        openingHoursSpecification: [{
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00", closes: "18:00",
        }],
      },
      {
        "@type": "WebSite", "@id": origin + "/#website", url: origin + "/",
        name: "Assist My Day", publisher: { "@id": origin + "/#organization" },
      },
    ],
  }} />;
}

export function PageStructuredData({ path, name, parent }: {
  path: string; name: string; parent?: { path: string; name: string };
}) {
  const url = origin + path;
  const breadcrumbs = [
    { path: "/", name: "Home" },
    ...(parent ? [parent] : []),
    ...(path === "/" ? [] : [{ path, name }]),
  ];
  return <JsonLd value={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url + "#webpage", url, name,
        isPartOf: { "@id": origin + "/#website" },
        about: { "@id": origin + "/#organization" },
        breadcrumb: { "@id": url + "#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
        itemListElement: breadcrumbs.map((item, index) => ({
          "@type": "ListItem", position: index + 1, name: item.name, item: origin + item.path,
        })),
      },
    ],
  }} />;
}

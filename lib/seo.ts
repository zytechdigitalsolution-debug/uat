import type { Metadata } from "next";
import { isPlaceholder, site } from "@/content/site";

interface PageSeo {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of appending " | Zytech" */
  absoluteTitle?: boolean;
}

export function pageMetadata({ title, description, path, absoluteTitle }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `${site.name}: ${site.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}

/** Organization + ProfessionalService structured data. Placeholder values are left out. */
export function organizationJsonLd() {
  const real = (v: string) => (isPlaceholder(v) ? undefined : v);
  const email = real(site.contact.email);
  const phone = real(site.contact.phone);
  const address = real(site.contact.address);
  const city = real(site.contact.city);
  const legalName = real(site.legal.companyName);

  const org = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    ...(legalName && { legalName }),
    url: site.url,
    logo: `${site.url}/zytech-logo.svg`,
    slogan: site.tagline,
    description: site.description,
    ...(email && { email }),
    ...(phone && { telephone: phone }),
  };

  const service = {
    "@type": "ProfessionalService",
    "@id": `${site.url}/#service`,
    name: `${site.name} cyber security services`,
    url: site.url,
    image: `${site.url}/opengraph-image.png`,
    description: site.description,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "India" },
    priceRange: "Contact us for pricing",
    ...(email && { email }),
    ...(phone && { telephone: phone }),
    ...((address || city) && {
      address: {
        "@type": "PostalAddress",
        ...(address && { streetAddress: address }),
        ...(city && { addressLocality: city }),
        addressCountry: "IN",
      },
    }),
    knowsAbout: [
      "Cyber security services India",
      "vCISO",
      "DPDP compliance",
      "Managed SOC",
      "Penetration testing",
      "ISO 27001",
      "SOC 2",
    ],
  };

  return { "@context": "https://schema.org", "@graph": [org, service] };
}
